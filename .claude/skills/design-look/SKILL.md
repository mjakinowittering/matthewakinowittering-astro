---
name: design-look
description: >-
    The look of Matthew's site and its rules: the product manager's stationery
    theme, the two surfaces, what each colour token is for, shape and outlines,
    type, the marker rule, icons, doodles and the sticker, links and controls,
    and what is left out. Load when choosing a colour, font, icon, doodle or
    sticker, adding a marker accent, styling a card, link or button, or
    restyling anything, so it stays inside the look.
---

# Design look

The page is **the product manager's own stationery**: index-card tints, sharpie
notes, the odd sticker, on outlined, tactile cards and buttons with pill labels
and a friendly geometric sans. The primary reference is the Meelo Webflow
template (https://meelo.webflow.io); the earlier editorial (Sera, Vega)
directions are superseded. Why it looks this way is in **`design-brief`**; the
exact values are in `docs/design/tokens.json` and `docs/design/specs/`, and the
boards (**`design-reference`**) win where they differ. How the code applies them
is in **`styling`**.

## Surfaces

Two levels only:

- **Page**: the warm base, alternating with a sand band from section to section
  (hero, How I work and Learning are sand). The header sits on the base.
- **Raised**: every card, the contact panel and the header's buttons sit on card
  white, outlined in ink.

## Colour tokens

The values live in `src/styles/global.css` `@theme`, each with a comment saying
what it is for: that file is their one home, and **`styling`** lists the
measured contrast. The roles:

| Token        | Used for                                         |
| ------------ | ------------------------------------------------ |
| `base`       | the page                                         |
| `sand`       | alternate section bands                          |
| `card`       | every raised surface                             |
| `ink`        | headings, outlines, offset shadows, button text  |
| `muted`      | body copy, dates, captions                       |
| `rule`       | the progress bar's track, the 404 footer's edge  |
| `hairline`   | dividers between course and gist rows            |
| `accent`     | tangerine: primary buttons, link underlines, bar |
| `ic-yellow`  | Projects pill                                    |
| `ic-blue`    | How I work pill                                  |
| `ic-green`   | Career pill                                      |
| `ic-pink`    | Learning pill, and the degree card's badge       |
| `ic-teal`    | Say hello pill                                   |
| `ic-apricot` | the hero sticker                                 |

- **Tangerine is the one accent.** Text on a tangerine fill is ink, not white.
  Tangerine is never used for body text; check every use against the Contrast
  rule in `CLAUDE.md`.
- The `ic-` tints are index-card colours, one per section, used only for that
  section's pill (and pink for the degree badge inside Learning). They are not a
  palette to reach for elsewhere.
- Rejected for now: Marigold, Rust, Red string, Purple, Teacup teal and Farrow &
  Ball Marmelo as accents. Keep the token name `accent` so a change is one
  value.

## Shape

The radii, stroke, shadow and column widths are tokens in `tokens.json`, and
`specs/foundations.md` says how they are used. The rules behind them:

- **Ink rules give the page its shape**: an ink line under the header and
  between every pair of sections, and between Career's rows and Learning's
  providers.
- **Outlines** in solid ink on cards, buttons, pills, screenshots and the hero
  photo.
- **Offset shadow**: buttons sit on a hard ink edge so they feel like physical
  cards, and hovering presses them down onto it. The hero photo and the degree
  card take a larger offset; the contact panel has none. No soft, blurred
  shadows anywhere.
- **Pill labels** sit above each section heading, centred, in small bold
  capitals, to orient a skimming reader, tinted with that section's index-card
  colour.
- **Section heads are centred.** The Career timeline and the contact panel are
  narrower centred columns; Projects and Learning use the full column.

## Type

- **Figtree** for everything: headings 800, buttons and labels 600 to 700, body
  400 to 500. Fallback `ui-sans-serif, system-ui, sans-serif`.
- **Permanent Marker** (weight 400) is the sharpie, used only under the marker
  rule below. Fallback ending in `cursive`.
- The scale is `type.groups` in `tokens.json`, and headings step down at phone
  width (`specs/foundations.md`); how the code sets it is in **`styling`**.

## The marker rule: human moments and building

**Clean sans carries the formal, credentialed side; the sharpie carries the
human, hand-made side.** The contrast tells the story at a glance. The marker
appears in exactly these places:

1. **Hero**: "and builder." on its own line under "I'm Matthew, a product
   leader", with a tangerine swish beneath it.
2. **Stats**: the big numbers on the stat cards.
3. **Projects**: "built after hours" under the heading, with a small drawn bat
   beside it.
4. **Learning**: "and still learning…" introducing the courses under the degree,
   with a drawn arrow curling down to them.
5. **Contact**: "What are you building?" inside the contact panel.

Everything else (headings, body, buttons, dates, the career timeline) stays
clean sans. The marker is always real text, never an image; never body copy;
never a whole section heading. Avoid the word "hobby": it undersells the
strongest builder proof.

## Icons

- **Hugeicons Free** (`@hugeicons/core-free-icons`, Stroke Rounded), which
  replaced Lucide in the redesign. One icon set across the site; never mix.
- Rendered statically as inline SVG, so icons ship no JavaScript
  (**`components-block`**, `Icon`).
- `currentColor`, stroke width 1.5. Labelling follows Accessibility in
  `CLAUDE.md`.
- **Drawn marks are not icons.** The hero's swish, the Projects bat, Learning's
  arrow and the hero's starburst are hand-drawn shapes from the reference,
  inline SVG in their sections, always decorative. Everything that is an icon
  (buttons, the header, doodles, the degree badge) is Hugeicons.

## Doodles and stickers

- Small ink line doodles that relate to their section, from the same Hugeicons
  set so the line matches: a lightbulb (Projects), binoculars and a navigation
  compass (How I work), a briefcase and a rocket (Career), a chat bubble (inside
  the contact panel). Hero and Learning have none.
- **At most two per section**, placed diagonally: one top left, one bottom
  right, 72px in from the section's edge and 4% across. The contact panel's
  bubble sits in the panel's top right corner. Each one's size and tilt are the
  reference's. Marker accents (the bat, the arrow) sit with their text and do
  not count.
- **Never sparkles**: they read as an AI cliché. No squiggles.
- Doodles decorate and never carry information: `aria-hidden="true"`, and hidden
  below 640px.
- **One sticker**: the apricot 14-point starburst on the hero photo's top left,
  the years in product in small bold capitals on two lines. The number is
  derived, never stored (see `CLAUDE.md`).

## Links and controls

- **Content links**: ink text with a tangerine underline that thickens on hover
  and focus. Header links have no underline until hovered, then a plain one.
- **Primary button**: tangerine fill, ink text, ink outline, offset shadow.
  **Ghost button**: card white with the same outline and shadow. Buttons carry a
  Hugeicons icon where the reference shows one: a leading mail, LinkedIn or code
  icon, a trailing chevron or arrow.
- Focus is always visible, per `CLAUDE.md`.

## Leave out

Scroll-triggered reveals, marquees, photo collages, testimonials, contact forms,
a theme toggle, and an "open to work" anything.
