# Paraglide messages: Matthew's site

The site ships English only (`locales: ["en"]` in
`project.inlang/settings.json`), with no locale switcher and no second file.

## Message or content?

| It is…                                                | It goes in         |
| ----------------------------------------------------- | ------------------ |
| prose about Matthew's work: a role, a course, a blurb | `src/content/`     |
| a label a component puts around that content          | `messages/en.json` |
| a section title or pill, a nav or button label        | `messages/en.json` |
| `alt` text for an image a component imports           | `messages/en.json` |
| `alt` text for an image a content file references     | that file's `alt`  |
| an `aria-label` for an icon, or an icon-only link     | `messages/en.json` |
| `<title>` and meta description                        | `messages/en.json` |

Which images and icons need text, and of which kind, is in `CLAUDE.md`,
Accessibility.

A section heading that comes from a blurb's `title` stays in the blurb; only
sections without a blurb (Projects, Learning) take their title from a message. A
section's pill is its `nav_` name. The marker lines (`hero_marker`,
`projects_marker`, `learning_marker`, `contact_marker`) are messages too, even
beside a blurb, so every marker accent has one home.

## Prefixes

| prefix                  | covers                                                                     |
| ----------------------- | -------------------------------------------------------------------------- |
| `site_`                 | the name, `<title>` pattern and meta description                           |
| `og_`                   | the sharing card's `alt` text                                              |
| `nav_`                  | the section names (`sections.ts`), the nav's label, menu and back to top   |
| `social_`, `footer_`    | the social and email buttons' labels, the footer                           |
| `hero_`                 | the hero's marker line, buttons, photo `alt` and sticker (two lines, `\n`) |
| `projects_`, `career_`  | the Projects and Career sections                                           |
| `learning_`, `contact_` | the Learning section and the contact panel                                 |
| `content_`              | fallbacks shared by every section                                          |
| `external_`             | the new-tab text inside `Button` and `ExternalTextLink`                    |
| `date_`, `duration_`    | date ranges and lengths, used through `src/lib/utils.ts`                   |
| `not_found_`            | the 404 page                                                               |

## This project's families

Beside the shared ones, measured off the current `en.json`:

| family                                          | register                                     | example                             |
| ----------------------------------------------- | -------------------------------------------- | ----------------------------------- |
| `_title`                                        | a short heading, first person where it fits  | `"Trained as a builder"`            |
| `nav_*`                                         | one to three words, the section's name       | `"How I work"`                      |
| `_marker`                                       | a few words, lower case unless a question    | `"built after hours"`               |
| action (`_see_*`, `_try_live`, `_get_in_touch`) | two to four words, verb first, sentence case | `"Try it live"`                     |
| `_alt`                                          | what the image shows                         | `"Black and white photo of {name}"` |

A pill that runs to a phrase, or a marker line that becomes a sentence, breaks
the layout the component was built around.

## Parameters, plurals and imports

Parameters match the surrounding keys: `"site_title": "{title} - {site}"`,
`"footer_copyright": "© {year} {name}"`. The plural keys to copy are the
`duration_*` ones.

Import messages from `@paraglide/messages.js`. `src/lib/sections.ts` and
`Nav.astro` show the stored-function pattern for a list of links.

## Compile

`src/paraglide/` is compiled by the Vite plugin in dev and build, and ignored by
git. For `npx astro check` on a fresh checkout, compile first:

```
npx paraglide-js compile --project ./project.inlang --outdir ./src/paraglide
```
