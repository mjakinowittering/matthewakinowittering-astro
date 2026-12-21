# Years in product

The "N+ years" figure that tells a visitor how long Matthew has worked in
product, shown wherever the page states his experience.

## Behaviour

The figure is whole years since the start of his product career, followed by
"+", as `duration_years_plus` spells it. It is worked out at build time, so it
moves on with each build rather than with each visit. It shows in the hero's
copy, on the hero's sticker, and in the page's meta description. In the hero
copy it is a `<time>` whose tooltip gives the start month and year.

## Rules

- **It counts from the one event marked `careerStart: true`.** The build fails
  if no event, or more than one, sets it, so a missing or doubled flag can't
  show a wrong number.
- **A career start date is never typed by hand**, in a page, a blurb or a
  message, and the figure is never stored in a content file. A typed date or
  number goes stale without anything failing.
- **A blurb shows the figure with `<CareerLength />`**, which is why `hero.mdx`
  is `.mdx`. A component or page reads the date through `getCareerStart()`.
- **`public/og.png` is the exception**: the sharing card is a static image, so
  its figure is baked in and redrawn by hand each December, from its board
  (`docs/design/specs/assets.md`).

## Lives in

- `src/lib/career.ts`: `getCareerStart()`, the one way to the start date
- `src/components/content/CareerLength.astro`: the figure inside a blurb
- `src/lib/utils.ts`: `calcLengthInYears()`, the whole-years figure
- `src/content/events/employment/2010-01/ask-jeeves/junior-product-manager.md`:
  the event marked `careerStart`
- Skills: `content-blurbs` for the hero copy, `content-events` for the flag
