---
name: components-site
description: >-
    The page chrome in src/components/site/: Nav (the sticky header, its menu,
    socials and scroll progress bar, and how it collapses on a phone), BackToTop
    and SiteFooter, with their scripts and the CSS they rely on. Load when
    changing the header, nav links, menu, progress bar, back to top or footer,
    or debugging the header hiding, focus or in-page link jumps.
---

# Site chrome

The header and footer on every page, in `src/components/site/`, built from the
primitives in **`components-block`**. What each holds and why it behaves as it
does is in **`design-layout`**, Header; the header storyboard in
`docs/design/reference/components/` draws its collapse. Each script stays small
and the page works without it.

## Nav

The sticky header (the `header` landmark) and the footer. The header is on the
page base with an ink bottom edge. `Nav` shows the name, linking home; the
sections in `src/lib/sections.ts` marked `inNav`, in a `nav` labelled
"Sections", with hrefs rooted at `/` so they work from the 404 page; and, from
640px, 44px square buttons for each social in `src/lib/socials.ts` and email,
each icon-only with an `aria-label`. From 900px (the `nav:` breakpoint) the
links sit inline; below it they move into a native `popover` menu opened by an
icon-only `<button popovertarget>` labelled "Menu", which the browser announces
as expanded or collapsed and closes on Escape or a tap outside. Below 640px the
menu also carries the socials, so they stay reachable on a phone. A short inline
script closes it after a link is followed.

A 4px progress bar runs along the header's top edge: a `rule` track with a
tangerine fill grown by a CSS scroll-driven animation (`scroll-progress` in
`global.css`), `aria-hidden` and absent where unsupported. `progress={false}`
leaves it out, as the 404 page does. The header's height, bar included, is the
`spacing-header` token, which the menu's `top-header` and `html`'s
`scroll-padding-top` also read.

Below 900px the header collapses as the reader scrolls (the why is in
**`design-layout`**, Header). The `<header>` is the sticky element and is
transparent; inside it, the bar (`#site-progress`, `relative z-10`, opaque) sits
above the inner part (`#site-header-inner`), which holds everything else. Nav's
script sets `data-hidden` on the `<header>`, and the classes
`max-nav:group-data-hidden:-translate-y-full` slide the inner part up behind the
bar while `max-nav:data-hidden:pointer-events-none` lets taps through the empty
box. So the attribute does nothing at 900px and wider. The script:

- reads the scroll once per animation frame from a passive listener, clamped to
  the page so rubber-banding doesn't count
- hides after 10px down and shows after 10px up, measured from where it last
  changed or held; it always shows within the header's height of the top, and
  never hides while the menu is open
- shows the header on `focusin`; `global.css` moves the header's scroll area
  down (`scroll-margin`) so focusing one of its controls never makes the browser
  scroll the page to clear the padding
- on a phone, sets `scroll-padding-top` per in-page link click: the bar's height
  when the jump goes down (the header will hide), bar plus header when it goes
  up

## BackToTop

`BackToTop` is a link to `#main`, the skip link's target, rendered at the end of
the homepage and hidden from 900px (`nav:hidden`). The browser's own fragment
navigation scrolls to the top and moves focus to `main`, so the link needs no
script to work; a small script only sets `data-shown` past one screen down and
removes it within half a screen of the top. Until then it is `invisible`, out of
the tab order, so without JavaScript it never shows.

## SiteFooter

`SiteFooter` is the copyright line only; its year is `new Date().getFullYear()`,
so it is right at each build. On the homepage it follows the contact panel with
no rule; `ruled` puts it under a hairline, as on the 404 page.
