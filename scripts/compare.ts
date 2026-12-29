// Managed by lore. Screenshots what the build renders and compares it, pixel by
// pixel, with the approved boards in docs/design/reference/. With --capture it
// instead saves what a board's story renders as the board, for a screen built
// before it had one. The manifest, the flags, what it writes and how to read it
// are in the design-compare skill, their one home: change them there with any
// change here.
//
// Node runs this TypeScript directly (type stripping, Node 22.18 and later).
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { basename, dirname, extname, join, relative, resolve } from 'node:path';

import pixelmatch from 'pixelmatch';
import { chromium, type Browser, type Page } from 'playwright';
import { PNG } from 'pngjs';

interface Story {
    title: string;
    name: string;
    // Storybook globals to open the story with, as its URL spells them:
    // "theme:light", or several joined by ";"
    globals?: string;
}

interface Board {
    name: string;
    file?: string;
    width: number;
    height?: number;
    page?: string;
    story?: Story;
    sections?: string[] | Record<string, string | [string, string]>;
}

interface Part {
    dir?: string;
    build?: string;
    fallback?: string;
}

interface Manifest {
    version: number;
    site?: Part;
    storybook?: Part;
    freeze?: string;
    // Crop each section as a full-width band down to where the next begins
    sectionsAsBands?: boolean;
    boards: Board[];
    // Boards only rendered to .png by --render-references, never compared
    references?: Reference[];
}

interface Reference {
    name: string;
    file?: string;
    width: number;
    height: number;
}

interface Box {
    x: number;
    y: number;
    w: number;
    h: number;
}

interface Captured {
    png: PNG;
    masks: Box[];
    sections: Record<string, Box | null>;
}

interface Served {
    origin: string;
    close: () => void;
}

interface Result {
    label: string;
    reference: string;
    build: string;
    pixels: number;
    vsHtml: number;
    percent: number | null;
}

type Row = Result | { label: string; note: string };

interface StoryEntry {
    id: string;
    title: string;
    name: string;
    type?: string;
}

interface Snapshot {
    html: string;
    rules: { text: string; base: string }[];
}

const reference = 'docs/design/reference';
const out = '.compare';
// Any pixel that differs from the board's .html fails; COMPARE_MAX=0.5 allows
// up to that percentage instead
const maxPercent = Number(process.env.COMPARE_MAX ?? 0);
const args = process.argv.slice(2);
const filters = args.filter((arg) => !arg.startsWith('--'));
const renderReferences = args.includes('--render-references');
const captureBoards = args.includes('--capture');
const noBuild = args.includes('--no-build');

const magenta = [255, 0, 255, 255];
// Animations and transitions off, no caret: the boards are still frames
const freezeAll = `*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}`;

const types: Record<string, string> = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.mjs': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.webp': 'image/webp',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.wasm': 'application/wasm'
};

const manifest = JSON.parse(
    await readFile(`${reference}/manifest.json`, 'utf8')
) as Manifest;
const named = <T extends { name: string }>(list: T[]): T[] =>
    list.filter(
        (board) =>
            filters.length === 0 ||
            filters.some((word) => board.name.includes(word))
    );
// Capture only ever writes a board with a story, so a board drawn in Claude
// design can't be overwritten
const boards = named(manifest.boards).filter(
    (board) => !captureBoards || board.story !== undefined
);
const references = renderReferences ? named(manifest.references ?? []) : [];
if (captureBoards && boards.length === 0) {
    console.error('No board with a story matches.');
    process.exit(1);
}
if (boards.length + references.length === 0) {
    console.log(
        manifest.boards.length
            ? `No board's name contains ${filters.join(' or ')}.`
            : 'No boards in the manifest yet: nothing to compare.'
    );
    process.exit(0);
}

// Serves a built folder on a free port. A path tries the file, then .html,
// then /index.html, then the manifest's fallback page for a single-page app
function serve(root: string, fallback?: string): Promise<Served> {
    const base = resolve(root);
    const find = (path: string): string | null => {
        const file = join(base, path);
        if (!file.startsWith(base)) return null;
        for (const candidate of [
            file,
            `${file}.html`,
            join(file, 'index.html')
        ]) {
            if (existsSync(candidate) && statSync(candidate).isFile()) {
                return candidate;
            }
        }
        return fallback ? join(base, fallback) : null;
    };
    const server = createServer((req, res) => {
        const path = decodeURIComponent(
            new URL(req.url ?? '/', 'http://x').pathname
        );
        const file = find(path);
        if (!file || !existsSync(file)) {
            res.writeHead(404).end();
            return;
        }
        res.writeHead(200, {
            'content-type': types[extname(file)] ?? 'application/octet-stream'
        });
        createReadStream(file).pipe(res);
    });
    return new Promise((done) =>
        server.listen(0, '127.0.0.1', () => {
            const { port } = server.address() as AddressInfo;
            done({
                origin: `http://127.0.0.1:${port}`,
                close: () => server.close()
            });
        })
    );
}

function build(part: Part | undefined, label: string): void {
    if (!part?.build) return;
    console.log(`Building ${label}: ${part.build}`);
    const { status } = spawnSync(part.build, { shell: true, stdio: 'inherit' });
    if (status !== 0) throw new Error(`${label} build failed`);
}

// Fills each mask magenta where it stands: its own text and border
// blended in, its children hidden, and a canvas's or video's own picture moved
// out of its box
const maskMedia = `
    [data-compare-mask], video, canvas {
        background: rgb(${magenta.slice(0, 3).join(' ')}) !important;
        border-color: rgb(${magenta.slice(0, 3).join(' ')}) !important;
        -webkit-text-fill-color: transparent !important;
        text-shadow: none !important;
        object-fit: none !important;
        object-position: -99999px 0 !important;
    }
    [data-compare-mask]::before, [data-compare-mask]::after,
    [data-compare-mask] * { visibility: hidden !important; }
`;

// A board's sections as { name: [board selector, build selector] }
function sectionSelectors(board: Board): Record<string, [string, string]> {
    const sections = board.sections ?? [];
    const entries: [string, string | [string, string]][] = Array.isArray(
        sections
    )
        ? sections.map((name) => [name, `[data-section="${name}"]`])
        : Object.entries(sections);
    return Object.fromEntries(
        entries.map(([name, selector]) => [
            name,
            Array.isArray(selector) ? selector : [selector, selector]
        ])
    );
}

// Waits until the story's play function, if any, has finished and nothing on
// the page is aria-busy, or fails after 15 seconds. A play function that opens
// a menu or hovers an item otherwise races the screenshot. Storybook keeps the
// story's render on the window, its phase `finished` once the play function is
// done, and shows its error display if the story threw.
async function untilDrawn(page: Page): Promise<void> {
    await page
        .waitForFunction(
            () => {
                const preview = (
                    window as {
                        __STORYBOOK_PREVIEW__?: {
                            currentRender?: { phase?: string };
                        };
                    }
                ).__STORYBOOK_PREVIEW__;
                // A page of the built site has no story to wait for
                const done =
                    !preview ||
                    ['finished', 'errored', 'aborted'].includes(
                        preview.currentRender?.phase ?? ''
                    );
                return done && !document.querySelector('[aria-busy="true"]');
            },
            undefined,
            { timeout: 15_000 }
        )
        .catch(async () => {
            await page.close();
            throw new Error('still drawing after 15 seconds');
        });
    if (
        await page.evaluate(() =>
            document.body.classList.contains('sb-show-errordisplay')
        )
    ) {
        await page.close();
        throw new Error('the story threw');
    }
}

// Loads a page at the board's size, frozen, and waits until it is drawn. Side 0
// is the board, side 1 the build. `masked` fills the masks in the page, so
// whatever is drawn over one, such as a dialog, is still compared.
async function open(
    browser: Browser,
    url: string,
    board: Board,
    side: 0 | 1,
    masked: boolean
): Promise<Page> {
    const page = await browser.newPage({
        viewport: { width: board.width, height: board.height ?? 900 },
        deviceScaleFactor: 1,
        reducedMotion: 'reduce'
    });
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.addStyleTag({
        content: freezeAll + (manifest.freeze ?? '') + (masked ? maskMedia : '')
    });
    await page.evaluate(async () => {
        await document.fonts.ready;
        // Scroll every lazy image into view, then wait for each to decode
        for (let y = 0; y < document.body.scrollHeight; y += innerHeight) {
            scrollTo(0, y);
            await new Promise((done) => setTimeout(done, 50));
        }
        scrollTo(0, 0);
    });
    // The build draws some things after the network has gone quiet, such as a
    // diagram, and marks them aria-busy until they are done. A board is
    // static, so only the build is waited for.
    if (side === 1) await untilDrawn(page);
    await page.evaluate(async () => {
        await Promise.all(
            [...document.images].map((img) => img.decode().catch(() => {}))
        );
        await new Promise((done) =>
            requestAnimationFrame(() => requestAnimationFrame(done))
        );
    });
    return page;
}

// Opens a page and returns a screenshot of its [data-compare="root"] (or the
// page, when there's none, or with `outer` the page's outermost visible
// element) plus the boxes of its masks and sections, relative to what was
// captured
async function capture(
    browser: Browser,
    url: string,
    board: Board,
    side: 0 | 1,
    masked: boolean,
    outer = false
): Promise<Captured> {
    const page = await open(browser, url, board, side, masked);
    const root =
        (await page.$('[data-compare="root"]')) ??
        (outer
            ? await page.$(
                  'body > :not(style, script, link, meta, template, noscript)'
              )
            : null);
    const shot = root
        ? await root.screenshot({ animations: 'disabled' })
        : await page.screenshot({
              animations: 'disabled',
              fullPage: board.height === undefined
          });
    const selectors = Object.fromEntries(
        Object.entries(sectionSelectors(board)).map(([name, pair]) => [
            name,
            pair[side]
        ])
    );
    const boxes = await page.evaluate(
        ({
            selectors,
            bands
        }: {
            selectors: Record<string, string>;
            bands: boolean;
        }) => {
            const root = document.querySelector('[data-compare="root"]');
            const scope = root ?? document;
            const origin = root
                ? root.getBoundingClientRect()
                : { left: -scrollX, top: -scrollY };
            const rel = (node: Element): Box => {
                const box = node.getBoundingClientRect();
                return {
                    x: Math.round(box.left - origin.left),
                    y: Math.round(box.top - origin.top),
                    w: Math.round(box.width),
                    h: Math.round(box.height)
                };
            };
            const masks = [
                ...scope.querySelectorAll('[data-compare-mask], video, canvas')
            ].map(rel);
            const found = Object.entries(selectors).map(
                ([name, selector]) =>
                    [name, scope.querySelector(selector)] as const
            );
            // As a band: from below the section's top border (one page draws the
            // rule between two sections as the lower one's top border, the other
            // as the upper one's bottom border) to where the next section starts,
            // or the end of what's captured, never shorter than its own box
            const top = (node: Element): number =>
                rel(node).y +
                Math.round(parseFloat(getComputedStyle(node).borderTopWidth));
            const width = root
                ? rel(root).w
                : document.documentElement.scrollWidth;
            const height = root
                ? rel(root).h
                : document.documentElement.scrollHeight;
            const sections = Object.fromEntries(
                found.map(([name, node], i) => {
                    if (!node) return [name, null];
                    const box = rel(node);
                    if (!bands) return [name, box];
                    const next = found[i + 1]?.[1];
                    const end = Math.max(
                        box.y + box.h,
                        next ? top(next) : height
                    );
                    return [
                        name,
                        { x: 0, y: top(node), w: width, h: end - top(node) }
                    ];
                })
            );
            return { masks, sections };
        },
        { selectors, bands: manifest.sectionsAsBands === true }
    );
    await page.close();
    return { png: PNG.sync.read(shot), ...boxes };
}

function paint(png: PNG, boxes: Box[]): PNG {
    for (const { x, y, w, h } of boxes) {
        for (
            let row = Math.max(0, y);
            row < Math.min(png.height, y + h);
            row++
        ) {
            for (
                let col = Math.max(0, x);
                col < Math.min(png.width, x + w);
                col++
            ) {
                png.data.set(magenta, (row * png.width + col) * 4);
            }
        }
    }
    return png;
}

function copy(png: PNG): PNG {
    return crop(png, { x: 0, y: 0, w: png.width, h: png.height });
}

function crop(png: PNG, { x, y, w, h }: Box): PNG {
    const left = Math.max(0, x);
    const top = Math.max(0, y);
    const width = Math.max(1, Math.min(w, png.width - left));
    const height = Math.max(1, Math.min(h, png.height - top));
    const part = new PNG({ width, height });
    PNG.bitblt(png, part, left, top, width, height, 0, 0);
    return part;
}

function pad(png: PNG, width: number, height: number, fill: number[]): PNG {
    const canvas = new PNG({ width, height });
    for (let i = 0; i < canvas.data.length; i += 4) canvas.data.set(fill, i);
    PNG.bitblt(png, canvas, 0, 0, png.width, png.height, 0, 0);
    return canvas;
}

interface Match {
    a: PNG;
    b: PNG;
    diff: PNG;
    w: number;
    h: number;
    mismatched: number;
}

// Pads a pair to the same size with magenta, so a size difference shows as a
// diff, and counts the pixels that differ
function match(ref: PNG, built: PNG): Match {
    const w = Math.max(ref.width, built.width);
    const h = Math.max(ref.height, built.height);
    const a = pad(ref, w, h, magenta);
    const b = pad(built, w, h, magenta);
    const diff = new PNG({ width: w, height: h });
    const mismatched = pixelmatch(a.data, b.data, diff.data, w, h, {
        threshold: 0.05
    });
    return { a, b, diff, w, h, mismatched };
}

function sideBySide(images: PNG[], gap: number): PNG {
    const width =
        images.reduce((sum, img) => sum + img.width, 0) +
        gap * (images.length - 1);
    const height = Math.max(...images.map((img) => img.height));
    const canvas = pad(
        new PNG({ width: 1, height: 1 }),
        width,
        height,
        [128, 128, 128, 255]
    );
    let x = 0;
    for (const img of images) {
        PNG.bitblt(img, canvas, 0, 0, img.width, img.height, x, 0);
        x += img.width + gap;
    }
    return canvas;
}

const percentOf = ({ mismatched, w, h }: Match): number =>
    Number(((100 * mismatched) / (w * h)).toFixed(2));

const fileName = (label: string): string => label.replaceAll('/', '--');

async function compare(
    label: string,
    html: PNG,
    built: PNG,
    png: PNG | null,
    guide: PNG | null
): Promise<Result> {
    const vs = match(html, built);
    await writeFile(
        `${out}/${fileName(label)}-diff.png`,
        PNG.sync.write(vs.diff)
    );
    await writeFile(
        `${out}/${fileName(label)}-side.png`,
        PNG.sync.write(sideBySide([vs.a, vs.b, vs.diff], 24))
    );
    return {
        label,
        reference: `${html.width}×${html.height}`,
        build: `${built.width}×${built.height}`,
        pixels: vs.mismatched,
        vsHtml: percentOf(vs),
        percent: png && guide ? percentOf(match(png, guide)) : null
    };
}

// The page as it stands, scripts and stylesheets out, every CSS rule in
// force kept as text with the address its urls are relative to
function snapshot(): Snapshot {
    const rules: { text: string; base: string }[] = [];
    for (const sheet of [
        ...document.styleSheets,
        ...document.adoptedStyleSheets
    ]) {
        const base = sheet.href ?? location.href;
        try {
            for (const rule of sheet.cssRules) {
                rules.push({ text: rule.cssText, base });
            }
        } catch {
            // A sheet the page cannot read has nothing of ours in it
        }
    }
    for (const field of document.querySelectorAll('input, textarea')) {
        const input = field as HTMLInputElement;
        if (input.type === 'checkbox' || input.type === 'radio') {
            input.toggleAttribute('checked', input.checked);
        } else if (field instanceof HTMLTextAreaElement) {
            field.textContent = field.value;
        } else {
            input.setAttribute('value', input.value);
        }
    }
    // The image each <img> chose at this size becomes its only one, so the
    // board loads nothing it doesn't hold
    for (const img of document.images) {
        if (img.currentSrc) img.setAttribute('src', img.currentSrc);
        img.removeAttribute('srcset');
        img.removeAttribute('sizes');
    }
    // Focus can't be saved in mark-up, so the focused element is marked and
    // the board focuses it again when it loads, focus ring and all
    document.activeElement?.setAttribute('data-capture-focus', '');
    // Likewise where a scrolling region stands
    for (const element of document.querySelectorAll('*')) {
        if (element.scrollTop || element.scrollLeft) {
            element.setAttribute(
                'data-capture-scroll',
                `${element.scrollTop} ${element.scrollLeft}`
            );
        }
    }
    const clone = document.documentElement.cloneNode(true) as HTMLElement;
    for (const node of clone.querySelectorAll(
        'script, style, link, noscript, iframe, picture > source'
    )) {
        node.remove();
    }
    return { html: clone.outerHTML, rules };
}

// Puts back what mark-up can't hold: where each region was scrolled, then focus
const restore = `<script>
for (const element of document.querySelectorAll('[data-capture-scroll]')) {
    const [top, left] = element.getAttribute('data-capture-scroll').split(' ');
    element.scrollTop = Number(top);
    element.scrollLeft = Number(left);
}
document.querySelector('[data-capture-focus]')?.focus({ preventScroll: true });
</script>`;

// Saves a file a captured board loads, named by its contents so two files of
// the same name never overwrite each other, and answers with its path. The
// copy any assets/ folder in reference/ already holds is used instead, so
// boards share their fonts and styles.
async function saveAsset(
    name: string,
    bytes: Buffer | string,
    boardFile: string
): Promise<string> {
    const ext = extname(name);
    const hash = createHash('sha256').update(bytes).digest('hex');
    const file = `${basename(name, ext)}-${hash.slice(0, 12)}${ext}`;
    const found = (await readdir(reference, { recursive: true })).find(
        (path) =>
            basename(path) === file && basename(dirname(path)) === 'assets'
    );
    if (found) return resolve(reference, found);
    const saved = resolve(dirname(boardFile), 'assets', file);
    await mkdir(dirname(saved), { recursive: true });
    await writeFile(saved, bytes);
    return saved;
}

// Fetches a file the board loads, once a run, and answers with the path the
// board uses for it
const fetched = new Map<string, string>();
async function asset(url: string, boardFile: string): Promise<string> {
    let saved = fetched.get(url);
    if (!saved) {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`${url}: ${response.status}`);
        const bytes = Buffer.from(await response.arrayBuffer());
        saved = await saveAsset(
            basename(new URL(url).pathname),
            bytes,
            boardFile
        );
        fetched.set(url, saved);
    }
    return relative(dirname(boardFile), saved);
}

// A CSS rule with each url() pointing at its copy, relative to the board's
// stylesheet in assets/
async function localise(
    text: string,
    base: string,
    boardFile: string
): Promise<string> {
    let out = '';
    let last = 0;
    for (const match of text.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
        const found = match[2] ?? '';
        if (found.startsWith('data:') || found.startsWith('#')) continue;
        const local = relative(
            join(dirname(boardFile), 'assets'),
            resolve(
                dirname(boardFile),
                await asset(new URL(found, base).href, boardFile)
            )
        );
        out += text.slice(last, match.index) + `url("${local}")`;
        last = (match.index ?? 0) + match[0].length;
    }
    return out + text.slice(last);
}

// Saves what a board's story renders, frozen and waited for as compare's
// build side is, as the board's .html
async function captureBoard(board: Board, url: string): Promise<void> {
    const page = await open(browser, url, board, 1, false).catch(
        (error: unknown) => {
            throw new Error(
                `${board.name}: ${error instanceof Error ? error.message : String(error)}`
            );
        }
    );
    const { html, rules } = await page.evaluate(snapshot);
    await page.close();

    const boardFile = boardHtml(board);
    const css: string[] = [];
    for (const rule of rules) {
        css.push(await localise(rule.text, rule.base, boardFile));
    }
    let body = html;
    for (const match of html.matchAll(/ src="([^"]+)"/g)) {
        const src = match[1] ?? '';
        if (src.startsWith('data:')) continue;
        // An image the story can't load either stays as it is: missing on
        // both sides, it draws the same broken image on both
        const local = await asset(new URL(src, url).href, boardFile).catch(
            () => null
        );
        if (local !== null) body = body.replace(match[0], ` src="${local}"`);
    }
    const sheet = await saveAsset(
        'styles.css',
        css.join('\n') + '\n',
        boardFile
    );
    const head = `<meta charset="utf-8"><title>${board.name}</title><link rel="stylesheet" href="${relative(dirname(boardFile), sheet)}">`;
    await mkdir(dirname(boardFile), { recursive: true });
    await writeFile(
        boardFile,
        `<!doctype html>\n${body
            .replace(/<head>[\s\S]*?<\/head>|<head>/, `<head>${head}</head>`)
            .replace('</body>', `${restore}</body>`)}\n`
    );
    console.log(`captured ${relative('.', boardFile)}`);
}

const boardHtml = (board: Board | Reference): string =>
    resolve(reference, `${board.file ?? board.name}.html`);
const boardPng = (board: Board | Reference): string =>
    join(reference, `${board.file ?? board.name}.png`);

const needsSite = boards.some((board) => board.page !== undefined);
const needsStorybook = boards.some((board) => board.story !== undefined);
if (!noBuild && !renderReferences) {
    if (needsSite) build(manifest.site, 'the site');
    if (needsStorybook) build(manifest.storybook, 'Storybook');
}

// COMPARE_CHROMIUM points at a Chromium or Chrome already on the machine
const browser = await chromium.launch({
    executablePath: process.env.COMPARE_CHROMIUM
});

// Renders each board's and reference's .png from its .html
async function renderPngs(): Promise<void> {
    for (const board of boards) {
        const { png } = await capture(
            browser,
            `file://${boardHtml(board)}`,
            board,
            0,
            false
        );
        await mkdir(dirname(boardPng(board)), { recursive: true });
        await writeFile(boardPng(board), PNG.sync.write(png));
        console.log(`rendered ${boardPng(board)}`);
    }
    for (const board of references) {
        const { png } = await capture(
            browser,
            `file://${boardHtml(board)}`,
            board,
            0,
            false,
            true
        );
        await writeFile(boardPng(board), PNG.sync.write(png));
        console.log(`rendered ${boardPng(board)}`);
    }
}

if (renderReferences) {
    await renderPngs();
    await browser.close();
    process.exit(0);
}

const site = needsSite
    ? await serve(manifest.site?.dir ?? 'build', manifest.site?.fallback)
    : null;
const storybook = needsStorybook
    ? await serve(manifest.storybook?.dir ?? '.storybook-static')
    : null;
let stories: StoryEntry[] = [];
if (storybook) {
    const response = await fetch(`${storybook.origin}/index.json`);
    const index = (await response.json()) as {
        entries?: Record<string, StoryEntry>;
        stories?: Record<string, StoryEntry>;
    };
    stories = Object.values(index.entries ?? index.stories ?? {}).filter(
        (entry) => entry.type === 'story' || entry.type === undefined
    );
}

if (captureBoards) {
    try {
        for (const board of boards) {
            const url = buildUrl(board);
            if (!url) {
                throw new Error(
                    `${board.name}: no story "${board.story?.title} / ${board.story?.name}"`
                );
            }
            await captureBoard(board, url);
        }
        // Each .png is made from the .html just written
        await renderPngs();
    } finally {
        await browser.close();
        storybook?.close();
    }
    process.exit(0);
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
const rows: Row[] = [];

function buildUrl(board: Board): string | null {
    if (board.page !== undefined && site) return site.origin + board.page;
    const wanted = board.story;
    const story = wanted
        ? stories.find(
              (entry) =>
                  entry.title === wanted.title && entry.name === wanted.name
          )
        : undefined;
    return story && storybook
        ? `${storybook.origin}/iframe.html?id=${story.id}&viewMode=story${
              wanted?.globals ? `&globals=${wanted.globals}` : ''
          }`
        : null;
}

try {
    for (const board of boards) {
        const label = board.name;
        const url = buildUrl(board);
        if (!url) {
            const story = board.story
                ? `"${board.story.title} / ${board.story.name}"`
                : 'or page';
            rows.push({ label, note: `no story ${story}` });
            continue;
        }
        if (!existsSync(boardHtml(board))) {
            rows.push({ label, note: 'no board .html' });
            continue;
        }
        const built = await capture(browser, url, board, 1, true).catch(
            (error: unknown) =>
                error instanceof Error ? error.message : String(error)
        );
        if (typeof built === 'string') {
            rows.push({ label, note: built });
            continue;
        }
        const ref = await capture(
            browser,
            `file://${boardHtml(board)}`,
            board,
            0,
            true
        );
        const refPng = existsSync(boardPng(board))
            ? PNG.sync.read(await readFile(boardPng(board)))
            : null;

        // The exported .png was drawn unmasked, so its guide paints the board's
        // masks over both, along with whatever is drawn on top of them
        if (refPng) paint(refPng, ref.masks);
        const guide = refPng ? paint(copy(built.png), built.masks) : null;
        await writeFile(
            `${out}/${fileName(label)}.png`,
            PNG.sync.write(built.png)
        );

        rows.push(await compare(label, ref.png, built.png, refPng, guide));
        for (const section of Object.keys(sectionSelectors(board))) {
            const r = ref.sections[section];
            const b = built.sections[section];
            if (!r || !b) {
                rows.push({
                    label: `${label}-${section}`,
                    note: `section not found in the ${r ? 'build' : 'board'}`
                });
                continue;
            }
            rows.push(
                await compare(
                    `${label}-${section}`,
                    crop(ref.png, r),
                    crop(built.png, b),
                    refPng ? crop(refPng, r) : null,
                    guide ? crop(guide, b) : null
                )
            );
        }
    }
} finally {
    await browser.close();
    site?.close();
    storybook?.close();
}

console.table(rows);
await writeFile(`${out}/report.json`, JSON.stringify(rows, null, 4));

const failing = rows.filter(
    (row) =>
        'note' in row ||
        (maxPercent === 0 ? row.pixels > 0 : row.vsHtml > maxPercent)
);
console.log(
    failing.length === 0
        ? `All ${boards.length} boards and their sections match the reference.`
        : `${failing.length} rows differ or are missing: ${failing.map((row) => row.label).join(', ')}`
);
if (failing.length) process.exitCode = 1;
