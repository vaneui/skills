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
  - `ui-check`: a Playwright script that opens a page at 360, 768, 1024 and 1280px, saves screenshots and reports sideways scroll, clipped text, words split across lines, small tap targets, missing names and labels, low contrast, blocks off the page column, uneven stacked blocks, hidden focus and console errors.
- `vaneui-layout` skill: the VaneUI page column, spacing and responsive props, and eight complete screen recipes, each rendered and checked at four widths.
- `vaneui-review` skill: a checker script that reports repeated defaults, classes that have a prop, a padded `Stack` in a padded surface, a stacked `Row` whose cards shrink, a `Field` with no control, unnamed icon buttons, buttons that submit a form by accident, clickable cards, nested interactive elements and raw flex `div`s, with file and line; then a check of the rendered page.
- Tests for both checker scripts (`tests/run.mjs`) with fixtures, run in CI.
- `evals/`: the prompts and results of agent tests with and without the new skills.
- `ui-check`: design-consistency checks on the rendered page: controls in the browser's own font, more than three font families, font sizes and colors a step apart from a common one, spacing off the 2px grid, uneven gaps between like items, and start edges 2 to 4px off an edge that the blocks beside them share. After the findings it prints the fonts, sizes, weights, colors, radii, shadows and spacing in use with their counts (`design` in the JSON output).
- Type checking for the scripts: they stay plain `.mjs` that run with `node`, now with JSDoc types that `tsc` checks in strict mode (`tsconfig.json`, a CI step).
- `ui-check`: five more checks, for problems that agents without the skill caught in a review test and agents with it missed: short values in a table cell (IDs, dates, amounts) that wrap onto two lines, columns of amounts aligned left, icons squeezed in a flex row, a page with no `main` landmark, and alerts (`role="alert"`) already on the page when it loads.

### Changed

- The `vaneui` plugin starts an exact `@vaneui/mcp` release (`npx -y @vaneui/mcp@1.3.11`) instead of whatever is newest on npm at each start, and the daily sync moves it to each new release. The Claude plugin directory accepts only pinned packages.
- Both plugins have a square icon with a solid background for their listing, and links to their docs and to GitHub issues for support. The `vaneui` icon used to be transparent, so its dark mark did not show on a dark background. The `vaneui` plugin declares the host its MCP server is downloaded from (`registry.npmjs.org`).
- `ui-check` and the skills that point to it check phones at 360px instead of 390px, the narrowest common phone width. Table values and header buttons that fit at 390px can wrap or overflow at 360px and 375px.
- The general plugin is now `vaneui-web` (shown as "Web UI by VaneUI", folder `plugins/vaneui-web`) instead of `web-ui`. The Claude plugin directory holds a name made only of generic words for a reviewer and refuses one that another publisher already uses. The marketplace maps the old name to the new one (`renames`), so an installed `web-ui@vaneui` becomes `vaneui-web@vaneui` when the marketplace updates. The skills keep their names.
- The marketplace owner and both plugin authors carry the contact address hello@vaneui.com next to the vaneui.com link, so a plugin directory can show where to write. Before, they had a name and a URL only.
- `vaneui` and `vaneui-layout` skills follow `@vaneui/ui` 1.13: `Code` wraps with its sentence (`whitespaceNowrap` keeps a snippet on one line), a `SegmentedControl` in a narrow container shrinks its segments and ends a long label in an ellipsis, so its labels stay short, and `aria-current="page"` on a `MenuItem` marks the current page of a navigation menu.

### Fixed

- `frontend-development`, `responsive-layout` and `ui-check`: the `description` in the frontmatter held `: ` without quotes, which a strict YAML parser rejects, so a tool that reads it that way could not load the skill. The descriptions are quoted now, and `scripts/check.mjs` fails on unquoted frontmatter values that a YAML parser would reject.
- `vaneui` references and checker data: a page that documents several components (Menu, Avatar, Breadcrumb, SegmentedControl) listed one component's props for all of them, so the checker told people to drop `sm`, `wFull` or `noShadow` from a Menu and missed the dropdown's own defaults. Each component now has its own prop list and checker entry.
- `vaneui-review` checker: an element in the second branch of a ternary (`{busy ? <Text /> : <Card />}`) was never looked at as a child, so a stacked `Row` whose `Card` sits there was not reported.
- `vaneui-review` checker: no `aria-label` request for a Spinner or Progress marked `aria-hidden`, no raw-layout report for a grid with a custom template or more than six columns, and a padded `Stack` inside a Card or Modal part (`CardBody`, `ModalBody`, ...) is now reported like one inside the surface.
- `ui-check`: a code block or table that scrolls sideways and is focusable only for keyboard scrolling is no longer reported as a small tap target.
- `ui-check`: an element whose outline is removed (`outline: none`) with nothing in its place is now reported as `focus-hidden`; the outline's width and color still changed on focus, so it used to pass.
- `vaneui` skill: the rule that every component renders an `<a>` with `href` was wrong. It now lists the sixteen that do, plus `Link`, and says what to do on the others.
- `vaneui-layout` skill: says the recipes are written for a Tailwind v4 build and how to write their few plain classes as `style` with the prebuilt stylesheet, where those classes do nothing.
- `vaneui-layout` skill: said that `Text`, `Title` and `Link` take no `flex1` or `noShrink` and that text must be wrapped in a `Col flex1` to size it. They take both since `@vaneui/ui` 1.12.1, and so does `Divider`.
