---
name: design-brief
description: >-
    Why Matthew's site is designed as it is: who it is for, how it positions him
    as a product leader and builder, the tone, the hidden structure in the copy,
    and the design decisions made and still open. Load when making any visible
    change, drawing a wireframe, writing or rewriting site copy, or reopening a
    design decision, so the change serves the brief rather than drifting from
    it.
---

# Design brief

The record of what the page is and why, agreed with Matthew at phone (390px),
tablet (1024px) and desktop (1280px) widths: who it is for, how it positions
him, its tone, and the decisions made and still open. Two skills carry the rest
of the design: **`design-look`** for the look and its rules, and
**`design-layout`** for the page section by section. The boards say exactly how
it looks and win where they differ; the domain skills say how the code does it
(`CLAUDE.md`, Where things are written down). A visible change follows all of
them and updates the domain skill.

## The reference is the source of truth

**`docs/design/reference/` is the visual source of truth.** This brief says why
the page looks as it does; the boards say exactly how. Which boards there are,
and the only intended differences between them and the build, are listed in its
`README.md`. How the boards are read, added and checked with `npm run compare`
is in **`design-reference`**.

- **Where this brief and the reference disagree, the reference wins**, and the
  brief is corrected to match
- A change the reference doesn't cover is agreed with Matthew as a wireframe,
  and the reference is then updated to show it

Every rule in `CLAUDE.md` still holds, in particular Accessibility, one light
theme, mobile first, facts in `src/content/` and UI copy in `messages/en.json`.

## Purpose

The site is a **hiring tool**. Every choice serves one question: would a hirer
read this and want to talk to Matthew?

- **Audience**: founders and hiring managers, largely at data and AI companies,
  deciding in seconds whether to keep reading.
- **He is quietly looking.** No "open to work" banner, nothing awkward if a
  current colleague lands on it. Contact is easy but understated: an email link
  and LinkedIn, never a loud call to action, never a form.
- The design is itself evidence of craft and taste. Clarity reads as confidence;
  clutter reads as hedging.

## Positioning

**Product leader and builder.** Both claims, each backed on the page.

- **Leader**: owns vision, mission and strategy, and tells the product
  narrative. Proof is the Acorn-i story (Ignite from internal tool to licensed
  SaaS, Texana from proof-of-concept to a shipped agentic product), the stats
  and the How I work section.
- **Builder**, two strands: hands-on fluency in the materials of the work
  (querying data, writing specs engineers trust, working in markdown and AI
  workflows) **and** shipping whole products solo (YouDemo, DyslexicWriter).
  Frame the first as capability, never a tool checklist. The Computing and
  Management degree is further builder evidence.

### Hidden structure, never named

The product canon shapes the copy but is **never cited on the page**: joining
vision down to features and back (Eriksson's Decision Stack), testing value,
usability, feasibility and viability before committing (Cagan's four risks),
horizons of confidence over dated roadmaps (Bastow's now, next, later), and
outcomes over output (the agency trap). Fluent readers recognise it; everyone
else simply understands it.

### Dyslexic thinking: the unspoken theme

Matthew is dyslexic and credits dyslexic thinking (big picture, patterns,
joining dots others miss) for much of his success. It runs through the site as a
**theme, never a label**: in the formal-versus-hand-made contrast and in threads
joined across the page. **Do not name dyslexia in site copy**; the only mention
is the DyslexicWriter project itself.

## Tone guardrails

**Friendly first, and understated.** Warm and a little playful, so the reader
thinks "easy to work with"; the content carries the credibility. Three things
must stay quiet:

- **Colour**: one bold accent on a calm warm base. Tints are soft, never candy.
- **Humour**: small and dry, in a word or a doodle, never a joke that needs
  explaining.
- **The detective idea**: product as detective work (gathering evidence, joining
  threads) is **subtext only**. No magnifying glasses, string boards or
  deerstalkers drawn on the page.

## Content and copy

- Short labels (pills, button text, headings, `alt` text) are Paraglide
  messages, and so are the marker lines. Anything longer than a sentence or two
  (the hero lead, How I work, the Career intro, the contact copy) is markdown in
  `src/content/`, so Matthew can edit it directly.
- The stat cards come from the `accomplishments` collection
  (**`content-accomplishments`**).
- Never invent a number or outcome; every figure is Matthew's.

## Decisions made

Settled when the redesign was built; reopen only with Matthew.

- **Hero sticker**: the apricot starburst, not the post-it.
- **Project titles**: plain, with no ruled line.
- **Photo**: the current photo stays until there is a new one, never a
  placeholder.
- **CV**: no "Download CV" button until a CV exists.
- **Provider order**: by most recent course, newest first (Pendo, then
  Anthropic, then ScrumAlliance today).
- **Course rows**: name, date and certificate only; bodies are not shown.
- **Stat cards**: no organisation on the card.
- **Marker lines**: messages, not blurb fields.
- **The bat**: a small drawn bat, as the reference shows, a drawn mark rather
  than an icon (Hugeicons Free has no bat).
- **Durations**: Career and the degree show dates only; the live duration island
  was removed with them.
- **Socials**: LinkedIn, GitHub and email as icon buttons in the header; the
  contact panel offers email and LinkedIn.
- **Sharing card**: the designed 1200 by 630 `public/og.png` is the Open Graph
  and Twitter image.
- **What I do, About me and My experience**: replaced by How I work.

## Open decisions

Raise these before building the part they touch:

- **Copy in his voice**: How I work and the contact panel are drafts.
- **The Ignite figures**: they are both in the Acorn-i role body and on the stat
  cards; whether the role body keeps them.
- **A new photo**: when Matthew supplies one, it replaces the hero photo.
- **The sharing card's years**: `og.png` bakes in the years figure, so its board
  and the image are redrawn each December, when the figure changes.
- **The CV**: when one exists, the button and where the file lives (`/resume` is
  reserved in `robots.txt`).
