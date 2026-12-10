<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/readme-banner-dark.png">
  <img alt="VaneUI skills for your coding agent. npx skills add vaneui/skills. Without the skill an agent writes Stack gap and Row itemsCenter, which repeat defaults, and Row mobileStack without itemsStretch; with the skill it writes Col, Row and Row mobileStack itemsStretch." src=".github/assets/readme-banner-light.png">
</picture>

# VaneUI agent skills

[![Test](https://github.com/vaneui/skills/actions/workflows/test.yml/badge.svg)](https://github.com/vaneui/skills/actions/workflows/test.yml)
[![license](https://img.shields.io/badge/license-MIT-blue.svg?style=flat)](#license)
[![agent skill](https://img.shields.io/badge/agent%20skill-SKILL.md-blue.svg?style=flat)](./plugins/vaneui/skills/vaneui/SKILL.md)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-blue.svg?style=flat)](#install)
[![VaneUI](https://img.shields.io/npm/v/%40vaneui/ui.svg?style=flat&label=%40vaneui%2Fui)](https://www.npmjs.com/package/@vaneui/ui)

Agent skills for coding agents that build web interfaces. The **vaneui-web** skills work with any framework or component library: they plan the layout, set a quality floor and check the rendered page at phone, tablet and desktop widths. The **vaneui** skills add what is specific to [VaneUI](https://vaneui.com): the boolean-prop API (`<Button primary lg filled>`), page layouts written with its components, and a review with a code checker.

**[VaneUI docs](https://vaneui.com/docs)** · **[VaneUI on GitHub](https://github.com/vaneui/vaneui)** · **[MCP server](https://github.com/vaneui/mcp)** · **[llms.txt](https://vaneui.com/llms.txt)**

## Install

In any agent that supports skills (Claude Code, Cursor, Codex, GitHub Copilot, Gemini CLI and others):

```bash
npx skills add vaneui/skills                      # pick from all six skills
npx skills add vaneui/skills --skill ui-check     # or name the ones you want
```

The command asks which agents to install for and whether to install for this project or for your user. Add `-g` to install for your user, or `--agent claude-code cursor` to pick the agents.

In Claude Code, the skills come as two plugins. `vaneui` also connects the [VaneUI MCP server](https://github.com/vaneui/mcp):

```
/plugin marketplace add vaneui/skills
/plugin install vaneui-web@vaneui
/plugin install vaneui@vaneui
```

## Skills

**For any web project** (plugin `vaneui-web`):

| Skill | What it does |
|---|---|
| [`frontend-development`](./plugins/vaneui-web/skills/frontend-development/SKILL.md) | Builds and changes frontends: follows the project's design system, or picks a specific direction for new UI, then builds to a floor of semantic HTML, keyboard access, contrast, states, performance and clear copy. Based on Anthropic's `frontend-design` skill. |
| [`responsive-layout`](./plugins/vaneui-web/skills/responsive-layout/SKILL.md) | Lays out screens that hold up from 320 to 1280px: one page column, a spacing scale, what each row does when the screen narrows, and eight screen patterns with desktop and phone sketches. |
| [`ui-check`](./plugins/vaneui-web/skills/ui-check/SKILL.md) | Opens the page in a real browser at 360, 768, 1024 and 1280px, saves screenshots and reports sideways scroll, clipped text, table values that wrap, squeezed icons, small tap targets, missing names, a missing main landmark, alerts read out on load, low contrast, blocks off the page column and hidden focus. Measures the design too: stray font families and sizes, near-duplicate colors, spacing off the scale, uneven gaps, edges out of line and numbers aligned left in tables, with an inventory of every font, color, radius and shadow. |

**For VaneUI projects** (plugin `vaneui`):

| Skill | What it does |
|---|---|
| [`vaneui`](./plugins/vaneui/skills/vaneui/SKILL.md) | Writes and fixes React UI with `@vaneui/ui`. Loads when a project depends on `@vaneui/ui` or `@vaneui/md`, or when you ask for UI built with VaneUI. |
| [`vaneui-layout`](./plugins/vaneui/skills/vaneui-layout/SKILL.md) | Builds whole screens with VaneUI: the page column, spacing and responsive props, and eight complete recipes (app shell, settings, dashboard, list and detail, data table, pricing, sign-in, landing) checked at four widths. |
| [`vaneui-review`](./plugins/vaneui/skills/vaneui-review/SKILL.md) | Reviews VaneUI code with a checker that reports each problem with its file and line (repeated defaults, classes that have a prop, double padding, stacked rows that shrink, unnamed icon buttons, buttons that submit by accident), then checks the rendered page. |

An agent sees only each skill's name and description until a task needs it. Then it reads the `SKILL.md` and opens a reference only when it needs one. The `vaneui` skill has one reference page per component with every prop and default, the full usage guide, the Tailwind class to prop mapping and the theming, dark mode, forms and Next.js guides.

The two scripts need a dependency in the project they run in: `ui-check` uses [Playwright](https://playwright.dev) and `vaneui-review` uses `typescript`.

## What changes with the skill

The same prompt (an account settings page with a profile form and three plan cards) and the same model, at phone width. Without the skill, the agent padded the form twice in one run and let the plan cards shrink in the other. With it, the cards line up and fill the width.

<img alt="Three phone screenshots of the same account settings page. Without the skill, run 1: the form card is wider than the plan cards. Without the skill, run 2: the plan cards shrink to their content and center. With the skill: the form and the plan cards share one width." src=".github/assets/with-and-without-skill.png" width="760">

Later agent tests with the layout skill: a VaneUI dashboard broke on a phone in 1 of 4 runs with the core skill alone and in none of 4 with `vaneui-layout` added. For a plain React and CSS page the general skills changed less, because the model already handles that case well. Prompts, method and numbers are in [evals](./evals/README.md).

## Skill, MCP server or llms.txt

| | Skill | [MCP server](https://github.com/vaneui/mcp) | [llms.txt](https://vaneui.com/llms.txt) |
|---|---|---|---|
| Set up | one command, for many agents | one config entry per agent | nothing |
| When the agent uses it | on its own, when the task matches | when it decides to call a tool | when it is told to fetch the URL |
| Works offline | yes | yes | no |
| Gives the agent | rules up front, references on demand | search and exact props on demand | the whole docs site |

They work together: the skill tells the agent how to write VaneUI code and points it at the MCP tools when they are connected.

## How the references stay current

`plugins/vaneui/skills/vaneui/references/` and the `vaneui-review` checker's data file are generated. `scripts/sync-references.mjs` rebuilds them from the docs corpus of the [VaneUI MCP server](https://github.com/vaneui/mcp), which follows the latest stable `@vaneui/ui` release, and the `Sync the Skill References` workflow runs it every day and commits any change. Every `SKILL.md` and recipe is written by hand.

## Contributing

Run the checks before you open a pull request:

```bash
node scripts/check.mjs           # every skill: frontmatter, length, links
node tests/run.mjs               # both checker scripts against the fixtures, and the recipes
npx tsc -p .                     # the scripts' JSDoc types
npx -y skills@1 add . --list
claude plugin validate .
```

`tests/run.mjs` needs `typescript` and `playwright` installed, and the type check also needs `@types/node` (`npm install --no-save typescript@5 playwright @types/node`, then `npx playwright install chromium`). The scripts are plain JavaScript with JSDoc types, so they run with `node` and need no build step.

Do not edit `references/` by hand: fix the docs in [vaneui/vaneui](https://github.com/vaneui/vaneui) or [vaneui/web](https://github.com/vaneui/web), or the sync script. Changes are listed in the [changelog](./CHANGELOG.md).

## License

[MIT](./LICENSE), except `frontend-development`, which is based on Anthropic's [`frontend-design`](https://github.com/anthropics/skills/tree/main/skills/frontend-design) skill and stays under the [Apache License 2.0](./plugins/vaneui-web/skills/frontend-development/LICENSE.txt). Its [notice](./plugins/vaneui-web/skills/frontend-development/NOTICE.md) lists the changes.
