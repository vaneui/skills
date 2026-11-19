# Changelog

All notable changes to the VaneUI agent skills are recorded here. The daily sync of the generated references is not listed.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Unreleased

### Added

- `vaneui` skill: rules for writing React UI with `@vaneui/ui` (setup, the boolean-prop model, defaults, component choice, layout, forms, overlays, theming and dark mode, anti-patterns and a finish checklist), with one reference page per component that lists every prop and default, the usage guide, the Tailwind class to prop mapping and the guides.
- `vaneui` Claude Code plugin, which installs the skill and the `@vaneui/mcp` docs server, and the `vaneui` marketplace that lists it.
- `Sync the Skill References` workflow: rebuilds the references from the vaneui/mcp docs corpus every day.
- `web-ui` Claude Code plugin with three skills for any framework:
  - `frontend-development`: follow the project's design system or pick a specific direction for new UI, then build to a floor of structure, keyboard and screen reader access, contrast, forms, states, responsive layout, performance and copy, and check the result in a browser. Based on Anthropic's `frontend-design` skill (Apache License 2.0, kept in the skill's folder with a notice of the changes).
  - `responsive-layout`: the page column, spacing, what each row does when the screen narrows, grids, sidebars and tables, and eight screen patterns with desktop and phone sketches.
  - `ui-check`: a Playwright script that opens a page at 390, 768, 1024 and 1280px, saves screenshots and reports sideways scroll, clipped text, words split across lines, small tap targets, missing names and labels, low contrast, blocks off the page column, uneven stacked blocks, hidden focus and console errors.
- `vaneui-layout` skill: the VaneUI page column, spacing and responsive props, and eight complete screen recipes, each rendered and checked at four widths.
- `vaneui-review` skill: a checker script that reports repeated defaults, classes that have a prop, a padded `Stack` in a padded surface, a stacked `Row` whose cards shrink, a `Field` with no control, unnamed icon buttons, buttons that submit a form by accident, clickable cards, nested interactive elements and raw flex `div`s, with file and line; then a check of the rendered page.
- Tests for both checker scripts (`tests/run.mjs`) with fixtures, run in CI.
- `evals/`: the prompts and results of agent tests with and without the new skills.
