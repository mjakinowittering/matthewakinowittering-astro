---
name: design-layout
description: >-
    The page section by section: the header and its collapse on a phone, the
    hero, Projects, How I work, Career, Learning, Contact, the footer and the
    404 page, with what each holds, its copy and how it changes at phone width.
    Load when changing a section's layout or contents, the header, menu, back to
    top, footer or 404 page, or writing or placing a section's copy.
---

# Design layout

What each part of the page holds and how it is arranged. Why the page is built
this way is in **`design-brief`**, the look it shares in **`design-look`**, and
exactly how it looks in the boards (**`design-reference`**), which win where
they differ.

Mobile first: each section is designed at phone width and scales up. Phone and
tablet differences are noted per section.

## Header

- **Sticky** at the top, on the page base with an ink bottom edge. Name on the
  left, the section links in the middle (Projects, How I work, Career, Learning,
  each an in-page anchor), and on the right three square icon buttons for
  LinkedIn, GitHub and email.
- **Scroll progress bar** along the header's top edge, filled in tangerine as
  the reader scrolls, decorative, and absent where unsupported. The 404 page has
  none.
- **Below 900px** the links collapse behind an icon-only menu button that works
  by keyboard and announces its state. **Below 640px** the social buttons go
  too, and the menu carries LinkedIn and GitHub. Navigation must work on a
  phone.
- **Below 900px the header collapses as you read**, as
  `docs/design/reference/components/header-storyboard.html` draws it: scrolling
  down slides it up out of view, leaving only the progress bar pinned to the
  top; any upward scroll slides it back. It ignores movement under about 10px,
  always shows near the top, never hides while the menu is open, and slides back
  whenever something in it takes focus. On a small screen the header costs a lot
  of the page; at 900px and wider, where the links sit inline, it stays as it
  is, always visible. Without JavaScript it simply stays sticky.
- **Back to top**, below 900px only: a round card-white button in the bottom
  right corner, as the boards draw it, shown once the page is more than a screen
  down. It returns to the very top and puts focus on the page's start, so a
  keyboard or screen reader user begins again from there.
- **In-page links glide** to their section at every width, and land just below
  whatever is showing at the top: the header, or on a phone the bar alone when
  the jump goes down. With reduced motion, jumps are instant and nothing slides
  or fades.

## 1. Hero

- On the sand band. `<h1>`: "I'm Matthew, a product leader" with "and builder."
  in marker on its own line, the tangerine swish beneath it. No "Hello"; lead
  with the role. No current-employer pill.
- A lead paragraph qualifying it with the hireable angle: data-heavy B2B SaaS, 0
  to 1, AI, and happy writing the query or the spec as well as the strategy. The
  years figure ("17+ years") is plain text, styled like the rest of it.
- Two buttons: "See what I've built" (primary, a trailing chevron, to Projects)
  and "Get in touch" (ghost, a leading mail icon, to contact).
- A round 280px photo of Matthew, outlined, on the 8px offset shadow, with the
  apricot starburst sticker overlapping its top left. The current photo stays
  until Matthew supplies a new one; never a dashed placeholder.
- **Stat cards** below the intro: three outlined 14px-radius cards in a row,
  number in marker, caption in sans, **sorted largest first**. They come from
  the `accomplishments` collection, not markup, and name no organisation.
- Phone: the photo comes first, then the text; the stat cards stack.

## 2. Projects

- Pill "Projects" (yellow), heading "Things I've built and shipped myself",
  marker "built after hours" with the drawn bat, all centred. Lightbulb doodle.
- Two cards side by side (one column on phone), on card white: a rounded,
  outlined screenshot inset from the card's edge, a plain title (no ruled line),
  description, then **tag pills and buttons aligned to the bottom** of the card
  so the two cards line up.
- Buttons: "Try it live" (primary, trailing arrow) and "View source" (ghost,
  leading code icon) **only when the project has a `sourceUri`**.
- DyslexicWriter's screenshot is its 1200×630 Open Graph image, saved as
  `src/content/projects/img/dyslexicwriter.png`.
- **Notes and snippets** closes the section, under the cards: more builder
  evidence, kept quieter than the projects. A heading the size of a project
  title and a muted one-line intro, with an "All gists" arrow link to the right
  (under the intro below 640px), then one outlined card with no shadow listing
  the gists. Each row is the title over its file name, then the language tag and
  a "View gist" arrow link on the right, rows divided by hairlines; below 640px
  the tag and link wrap under the title.

## 3. How I work

- On the sand band, centred. Pill "How I work" (blue), then **two sentences
  only**, carrying the hidden structure (**`design-brief`**): the first as a
  large bold statement, the second smaller and muted beneath it. Binoculars and
  compass doodles. Replaces the three "What I do" cards and the About me and My
  experience blurbs.
- The current two sentences are a draft; Matthew will rewrite them in his own
  voice.

## 4. Career

- Pill "Career" (green) and heading "Where I've worked", centred, then a short
  intro paragraph (the arc from Ask.com through a WPP company to Acorn-i, and
  two acquisitions), a left-aligned block centred under the heading.
- A "Download CV" button goes under the intro **once a CV exists**; until then
  nothing renders (a Features item in `README.md`).
- A centred 760px timeline: each row is the date range in a narrow left column
  (small capitals), then "role at organisation" and the role body beside it; on
  a phone the date sits above. Rows are 30px apart, divided by ink rules as wide
  as the timeline. **Dates only, no duration.** Every role stays. Briefcase and
  rocket doodles.

## 5. Learning

- On the sand band. Pill "Learning" (pink), heading "Trained as a builder". One
  merged section replacing today's Education and Training, using the full 1120px
  column.
- **The degree first**, as a featured card on the 8px offset shadow: a pink
  mortarboard badge, then "2005 – 2009 · Loughborough University" in small
  capitals, Computing and Management, BSc (Hons) 2:1, its full body (including
  the final-year project) and a "View course" link. **No duration.**
- Then marker "and still learning…" with its drawn arrow, then one outlined card
  listing the courses **grouped by provider**, providers sorted by their most
  recent course (newest first), courses newest first within each.
- Each provider is a numbered row (01, 02…) that opens and closes, showing its
  name, how many courses and the latest date, with a round chevron button. Only
  the newest provider starts open. The provider's name is not a link.
- Each course row: name, date and "Certificate ↗" **only when it has a `uri`**,
  the date and certificate aligned right, rows divided by hairlines. On phone a
  row wraps to two lines. A course's body is not shown; it stays in its file as
  the record.
- **Lose nothing**: every course stays.

## 6. Contact

- Pill "Say hello" (teal) and heading "Fancy a chat about product?", centred,
  above an outlined card-white panel 720px wide with a 20px radius and no
  shadow.
- Inside, centred: "What are you building?" in marker, then three short
  sentences (left-aligned), then "Get in touch" (email, primary, mail icon) and
  LinkedIn (ghost, LinkedIn icon). GitHub lives in the header. Chat bubble
  doodle in the panel's top right corner.
- The current sentences are a draft for Matthew to put in his own voice: they
  are about talking product, turning vision into strategy and strategy into
  features, and how AI is changing the role.

## Footer

Copyright line only, 56px under the contact panel with no rule. The socials live
in the header and the contact panel.

## 404 page

The classic pattern on the same tokens, as the reference draws it: the shared
header without its progress bar, then a centred 640px column with a large "404"
(decorative, `aria-hidden`), the `<h1>` "Page not found", one line ("Sorry, the
page you're looking for doesn't exist or has moved."), a larger primary "Back to
the homepage" button, then "Or try one of these:" and the five sections as
sentence-case pill links in their index-card colours (Projects, How I work,
Career, Learning, Say hello). The footer sits under a `rule` edge. No
illustration, no doodles and no marker font.
