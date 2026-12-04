# Todo review: this project

## The lists

`README.md`'s Todo has `### Bugs` and `### Features`. There is no
`### Manual testing` yet: add it, after Features, the first time an item needs
it.

A gap against `CLAUDE.md`'s Accessibility rules is a Bug, as that section says.
So is a button that renders with no link: the View source button was filed as a
Bug because it is built and always renders, source or not.

The themes in use are Projects, Sharing, Redesign and Tooling.

## What a plan covers here

- Visible changes follow `design-brief` as well as `ascii-wireframes`.
- There is no test suite, so a plan names what to look for on the built page at
  phone, tablet and desktop width, and for a visible change the keyboard and
  screen reader pass `CLAUDE.md` asks for before the PR.
- New Paraglide keys (`i18n-messages`), and any frontmatter field added with its
  first use (`CLAUDE.md`, Content).
- Load the matching project skills from the CLAUDE.md Project skills table.
