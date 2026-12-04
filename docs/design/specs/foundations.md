# Foundations

The design system's foundations, distilled from Claude design's "Matthew
Akino-Wittering Design System". Every value is in `../tokens.json`, by name;
this page says how the names are used. Why the page looks as it does (the
surfaces, colour roles, the marker rule, icons, doodles) is in `design-brief`,
and how the code applies the tokens is in `styling`. Neither is repeated here.

## Tokens

`tokens.json` is the design's list of every value: colour, type, spacing,
radius, shadow, stroke and size, each with a usage note. The code's home for the
values it uses is `src/styles/global.css`, and the two must agree. A mismatch is
a Bugs item in `README.md`'s Todo list, never fixed by editing `tokens.json` to
match the code.

Not every token has a `@theme` entry: spacing, stroke and most sizes are written
as Tailwind steps or arbitrary values (`border-[1.5px]`, `gap-7`,
`max-w-[688px]`), which is fine as long as the value is the token's.

## Type

The scale is `type.groups` in `tokens.json`: display, headings, text and marker
styles, each with its size, line height, weight, tracking and where it is used.
Two rules the list doesn't show:

- **One step down at 640px.** `display-hero`, `heading-section` and `statement`
  drop to their phone sizes below `breakpoint-sm`; nothing else changes size
- **Uppercase is a style, not typing.** `meta` and `pill-label` are set in
  capitals by CSS and open up to 0.06em; their text is written in sentence case

## Spacing and layout

- The page container is `container-page`, a 1120px column inside a `gutter`
  either side, at every width
- Sections pad `section-y` top and bottom, `section-y-phone` below 640px
- Reading columns narrow inside it: `column-career` for the timeline,
  `panel-contact` for the contact panel, `column-404` for the 404 page
- Gaps come from the named steps: `stack` in the hero, `grid-gap` between
  project cards, `tile-gap` between stat cards, `control-gap` between buttons
- Two breakpoints only: `breakpoint-sm` (type, doodles, the header's social
  buttons) and `breakpoint-nav` (inline links, or the menu, collapsing header
  and back to top below it)
- Every control is at least `target` square

## Lines and focus

- `stroke-outline` draws every outline and rule: cards, buttons, pills, tags,
  screenshots, the photo, and the ink rules between sections
- `stroke-focus` is the one focus ring, solid `ink`, offset 2px onto the
  surrounding surface
- `underline` and `underline-hover` are a content link's tangerine underline,
  offset 4px

## Motion

Small and functional only: a 2px button press, the header sliding away on a
phone, back to top fading in, in-page links gliding to their section. All of it
stops under reduced motion. Never scroll-triggered reveals, marquees or
autoplay.

## Voice

The design system's copy rules, for any label or line the boards draw:

- **Sentence case** for headings, buttons, labels and pill links
- **No emoji and no exclamation marks**, and no buzzwords ("passionate",
  "ninja", "rockstar")
- **Questions invite, they don't push**: "What are you building?", "Fancy a chat
  about product?"
- **Numbers use en-GB separators** (1,200+) and are never rounded up
