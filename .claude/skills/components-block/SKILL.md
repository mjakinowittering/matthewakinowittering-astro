---
name: components-block
description: >-
    The shared primitives in src/components/ui/ (Section, SectionHead, Pill,
    Card, Tag, Button, ExternalTextLink, Icon, Doodle): what each is for, its
    props, and when a new primitive is justified. Load when building or editing
    any section or card, adding a button, link, pill, tag or icon, or tempted to
    write a section wrapper, heading or link by hand.
---

# Block components

Primitives know nothing about content collections. They take plain props and
slots, and every section is assembled from them. Before writing markup for a
wrapper, heading, card, button, pill, icon or external link, use the primitive.

Their values come from the reference pack in `docs/design/reference/` (see
**`design-brief`**). The boards size every box as `border-box`, as Tailwind
does, so a width or height read off a board includes its padding and border:
never add `box-content`.

## Catalogue

### `Section`

```astro
<Section id="learning" alt class="gap-8">
    …
</Section>
```

`id` is the anchor the nav links target, `alt` puts it on the sand band, `pad`
picks the vertical padding from a lookup, and `class` sets the content column's
layout, usually its `gap`. The content column is a flex column, 1120px wide with
24px gutters at every width (`max-w-page px-6`), and `relative`, so a `Doodle`
inside sits in its padding. `pad` is `py-16 sm:py-24` for most sections; the
hero has its own, and Contact has no bottom padding because the footer below it
supplies it. Each section after the first draws the 1.5px ink rule above itself
(`not-first:border-t`) and clips its overflow. Neighbours alternate `alt`.

### `SectionHead`

```astro
<SectionHead pill={m.nav_projects()} tone="yellow" title={m.projects_title()}>
    <p class="font-marker …">{m.projects_marker()}</p>
</SectionHead>
```

A centred column, 14px apart: the section's pill, its `<h2>`, then the optional
slot, outside the `<h2>`, for what follows it (Projects' marker line, Career's
intro). How I work has no heading beyond its pill, so it puts a `Pill` inside
its own `<h2>` instead.

### `Pill`

```astro
<Pill tone="green">{m.nav_career()}</Pill>
<Pill tone="teal" href="/#contact">
    {m.nav_contact()}
</Pill>
```

An outlined, fully round label in a section's index-card colour (`tone`:
`yellow`, `blue`, `green`, `pink`, `teal`). As a label it is 12px bold uppercase
with wide tracking; with `href` it is a sentence-case 14px link pill, as on the
404 page. The tones belong to their sections (`src/lib/sections.ts`); never pick
one for decoration.

### `Tag`

```astro
<Tag as="li">{tag}</Tag>
<Tag>{language}</Tag>
```

A small outlined label on the page base: a project's tags, a gist's language.
Sentence case, unlike `Pill`, and it belongs to no section. `as` is `span` (the
default) or `li`.

### `Card`

```astro
<Card as="li" shape="tile" class="px-5.5 py-5">
    …
</Card>
<Card as="article" shadow class="p-6 sm:p-8">
    …
</Card>
```

The raised surface: card white with a 1.5px ink outline. `as` is `div`, `li` or
`article`; `shape` is `card` (16px, the default), `tile` (14px, the stat cards)
or `panel` (20px, the contact panel); `shadow` adds the large `8px 8px 0` offset
(the degree card); `class` sets padding and layout.

### `Button`

```astro
<Button href="#projects" icon={ArrowDown01Icon} iconAfter>
    {m.hero_see_projects()}
</Button>
<Button href={sourceUri} variant="ghost" external icon={SourceCodeIcon}>
    {m.projects_view_source()}
</Button>
```

It is always a link (`href` is required). `variant` is `primary` (tangerine) or
`ghost` (card white); `size="lg"` is the 404 page's larger button; `external`
opens a new tab; `icon` puts an 18px icon beside the label, after it with
`iconAfter`, for arrows.

Both variants are outlined in ink with ink text (15px, semibold, 44px tall), on
a hard `0 4px 0` ink edge; hovering or pressing moves it down 2px onto a 2px
edge. One primary per group, the action Matthew most wants taken; the rest are
ghost.

### `ExternalTextLink`

```astro
<ExternalTextLink href={organisation.data.uri}>
    {organisation.data.name}
</ExternalTextLink>
```

An inline text link opening in a new tab, styled with the `link` utility.
`arrow` adds a 14px trailing arrow, as on the Certificate links; organisation
names and View course go without. An optional `class` replaces the `link` style.

`Button external` and `ExternalTextLink` are the one home for new-tab links:
both add the visually hidden `external_new_tab` message ("(opens in a new tab)")
that `CLAUDE.md`'s Accessibility section asks for.

### `Icon`

```astro
<Icon icon={Mail01Icon} class="size-5" />
<Icon icon={CheckmarkBadge01Icon} label={iconLabel} />
```

Renders a Hugeicons Free icon (imported from `@hugeicons/core-free-icons`) as
static inline SVG in `currentColor`, so icons ship no JavaScript. Without
`label` it is decorative (`aria-hidden`); with one it gets `role="img"` and that
`aria-label`, for an icon that carries meaning. Size it with a `size-*` class.
Drawn marks are not icons (**`design-look`**, Icons).

### `Doodle`

```astro
<Doodle icon={Idea01Icon} position="top-left" class="size-[38px] -rotate-10" />
```

A decorative ink line icon, always `aria-hidden` and hidden below 640px.
`position` is `top-left` or `bottom-right` (72px in and 4% across, in a
section's padding) or `top-right` (inside the contact panel). `class` is
required: each doodle's size and tilt are copied from the reference. Placement
rules are in **`design-look`**, Doodles and stickers.

## Writing a new primitive

Only when the same markup is needed in **two** places (YAGNI). Then:

- It goes in `src/components/ui/`, named for what it is, PascalCase, with a line
  in `ui/index.ts`; import it as `{ Name } from '@components/ui'`
- `interface Props` with defaults set in the destructure:
  `const { size = 'md' } = Astro.props;`
- Variants are a lookup object fed into `class:list`, as `Button`, `Pill` and
  `Doodle` do, never a chain of ternaries
- No content collection imports, no hardcoded copy; text arrives by prop or
  slot, or from `messages/en.json` for the primitive's own labels
- Colours from tokens only (see **`styling`**)
- Meets `CLAUDE.md`'s Accessibility rules from the first commit: a visible focus
  style, and any label from `messages/en.json`
- Replace the duplicated markup with it in the same commit
