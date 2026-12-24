# Assets

The brand's files and the rules for each, distilled from Claude design's
"Matthew Akino-Wittering Design System". Icons, doodles and drawn marks are in
`design-brief`; the sizes they are drawn at are in `components.md`.

## Brand

| File                          | What it is                                                                                          | Board                          |
| ----------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------ |
| `public/favicon.svg`          | a Figtree ExtraBold "M" over the tangerine swish, on a `card` tile with an `ink` outline and shadow | `reference/components/favicon` |
| `public/favicon.ico`, `-32`   | the same, for older browsers                                                                        | `reference/components/favicon` |
| `public/apple-touch-icon.png` | 180px, on `base`, so the phone's rounded mask never clips the card                                  | `reference/components/favicon` |
| `public/og.png`               | the 1200×630 sharing card                                                                           | `reference/screens/og-image`   |

`npm run favicons` builds the favicon files from `public/favicon.svg` and
`src/assets/favicon-64.svg`.

The sharing card bakes in the years figure ("17+ years in product"), so it is
redrawn from its board whenever the figure changes, each December. Its text
alternative is the `og_image_alt` message.

## Photography

The portrait is black and white on a transparent background: colour comes from
the page, never the photo. It sits in a `photo` circle, outlined in `ink` on
`shadow-panel`, cropped to the top, with the sticker on its top left.

## Screenshots

Project screenshots are 1200×630, the Open Graph ratio, and sit beside their
project in `src/content/projects/img/`. Each is shown outlined with
`radius-button` corners, with descriptive alt text.
