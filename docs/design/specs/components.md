# Components

What each component in the design system looks like, by token name, distilled
from Claude design's "Matthew Akino-Wittering Design System". The values are in
`../tokens.json`; the boards draw them exactly. Which section uses what, and
why, is in `design-layout` and `design-brief`; how the code builds each one is
in `components-block`, `components-site` and `components-sections`.

| Design system | Built as                     |
| ------------- | ---------------------------- |
| Button        | `ui/Button.astro`            |
| ContentLink   | `ui/ExternalTextLink.astro`  |
| Card          | `ui/Card.astro`              |
| Pill          | `ui/Pill.astro`              |
| Tag           | `ui/Tag.astro`               |
| SectionHead   | `ui/SectionHead.astro`       |
| Icon          | `ui/Icon.astro`              |
| Doodle        | `ui/Doodle.astro`            |
| Header        | `site/Nav.astro`             |
| BackToTop     | `site/BackToTop.astro`       |
| Footer        | `site/SiteFooter.astro`      |
| StatCard      | in `sections/Hero.astro`     |
| Sticker       | in `sections/Hero.astro`     |
| MarkerNote    | in each section that has one |
| ProjectCard   | `entries/Project.astro`      |
| RoleRow       | `entries/Role.astro`         |
| DegreeCard    | `entries/Degree.astro`       |
| ProviderList  | `entries/Provider.astro`     |
| ContactPanel  | `sections/Contact.astro`     |
| NotFound      | `pages/404.astro`            |

## Actions

- **Button**: a link on `stroke-outline` `ink`, `radius-button`,
  `shadow-offset`; at least `target` tall, 18px side padding, `button` type.
  Primary is an `accent` fill, ghost a `card` fill, both with `ink` labels. At
  most one primary in a group. Hover and press move it 2px down onto
  `shadow-offset-press`. The large size (50px, 16px bold) is only the 404's one
  button. An icon leads for a noun (mail, LinkedIn, code) and trails for a
  direction (chevron, arrow).
- **ContentLink**: `ink` text on an `accent` `underline`, thickening to
  `underline-hover`. A Certificate link adds a 14px `arrow-up-right-01` and a
  hidden "Certificate for {course}" name. Header links are the exception: a
  plain 2px ink underline on hover only.
- **BackToTop**: a real link to the page's start, 52px, `radius-pill`, `card`,
  `stroke-outline` `ink`, `shadow-offset-sm`, `arrow-up-01` at 24px; fixed 20px
  from the right and 24px plus the safe area from the bottom. Its behaviour is
  drawn in `reference/components/header-storyboard.html`.

## Surfaces

- **Card**: `card` on `stroke-outline` `ink`, in three shapes: `radius-card`
  (project cards, the degree card, the Learning list), `radius-tile` (stat
  cards), `radius-panel` (the contact panel). Only the degree card and the hero
  photo take `shadow-panel`. Padding is the consumer's: 24px for a card, 20px by
  22px for a tile.
- **StatCard**: a tile, 6px gap inside, the number in `marker-stat` and the
  caption in `small` `muted`. A row wraps at 220px a tile, `tile-gap` apart.
- **ContactPanel**: the panel shape with no shadow, `panel-contact` wide,
  centred, 40px by 32px padding (36px by 20px below 640px). The question in
  `marker-note` tilted -2°, the paragraph left-aligned in `muted` (max 60ch),
  then a primary and a ghost button, the chat-bubble doodle top right.

## Entries

- **ProjectCard**: a card, content clipped; the screenshot inset 22px at
  1200×630, outlined with `radius-button` corners; title in `heading-card`,
  description in `body` `muted`; tags pushed to the foot so cards in a row line
  up. Cards sit in columns at least 300px wide, `grid-gap` apart.
- **RoleRow**: rows in `column-career`, 30px apart, divided by `stroke-outline`
  `ink` rules. The date in `meta` on the left; the h3 in `heading-row` with "at"
  at weight 500 and the organisation as a content link; the body in `body-row`
  `muted`, max 64ch. Below about 600px the date stacks above.
- **DegreeCard**: a card on `shadow-panel`, 32px padding (24px below 640px). A
  64px `ic-pink` `radius-tile` badge with the mortarboard at 32px; the meta line
  in `meta`, the title in `heading-degree`, the body in `body` `muted` (max
  68ch), then "View course".
- **ProviderList**: one card, providers divided by `stroke-outline` `ink` rules.
  Each is a `<details>`: a two-digit number in `muted`, the name in
  `heading-provider`, a summary in `small` `muted`, and a 36px round chevron
  toggle that turns when open. Course rows are divided by `hairline`: the name
  at 600, the date in `small` `muted`, and a Certificate link only when there is
  one.

## Marks and labels

- **Pill**: `stroke-outline` `ink`, `radius-pill`, `ink` text on its section's
  tint. A label is `pill-label` with 4px by 12px padding; a link (the 404 page)
  is 14px bold sentence case, at least 36px tall, 14px side padding, underlined
  on hover.
- **Tag**: `base` fill, `stroke-outline` `ink`, `radius-pill`, 3px by 10px
  padding, `tag` type, 8px apart. Two words at most; not a link, no colour.
- **SectionHead**: a centred column with 14px gaps: the pill, the h2 in
  `heading-section`, and an optional line. An intro paragraph under it stays
  left-aligned in `muted`, max 56ch. How I work's pill stands alone above its
  statement.
- **Icon**: sizes are 18px in buttons, 20px in the header's square buttons, 22px
  for the menu toggle, 24px for back to top, 14px on a Certificate arrow and
  32px in the degree badge.
- **Doodle**: each its own size (34 to 46px) and tilt (-14° to 12°).
- **MarkerNote** and **Sticker**: as `design-look`'s marker rule and its Doodles
  and stickers say.

## Site

- **Header**: on `base` with a `stroke-outline` `ink` rule under it, height
  `header-height`. The name in `brand-name`; links in `button` type. Square
  buttons are `target`, `card`, `radius-button`, `shadow-offset-sm`, icon 20px.
  The 4px progress bar is an `accent` fill over a `rule` track. Its behaviour
  below 900px is drawn in `reference/components/header-storyboard.html`.
- **Footer**: one line in `small` `muted`, inside the container. On the 404 page
  it takes a `rule` top edge.
- **NotFound**: drawn in `reference/screens/404-*.html`: `column-404`, the
  numeral in `numeral-404`, the h1 in `heading-section`, one line in `muted` at
  19px, the large primary button, then the five pill links.
