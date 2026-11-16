<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/readme-banner-dark.png">
  <img alt="VaneUI skills for your coding agent. npx skills add vaneui/skills. Without the skill an agent writes Stack gap and Row itemsCenter, which repeat defaults, and Row mobileStack without itemsStretch; with the skill it writes Col, Row and Row mobileStack itemsStretch." src=".github/assets/readme-banner-light.png">
</picture>

# VaneUI agent skills

[![Test](https://github.com/vaneui/skills/actions/workflows/test.yml/badge.svg)](https://github.com/vaneui/skills/actions/workflows/test.yml)
[![license](https://img.shields.io/badge/license-MIT-blue.svg?style=flat)](./LICENSE)
[![agent skill](https://img.shields.io/badge/agent%20skill-SKILL.md-blue.svg?style=flat)](./plugins/vaneui/skills/vaneui/SKILL.md)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-blue.svg?style=flat)](#install)
[![VaneUI](https://img.shields.io/npm/v/%40vaneui/ui.svg?style=flat&label=%40vaneui%2Fui)](https://www.npmjs.com/package/@vaneui/ui)

Agent skills that teach AI coding agents to write [VaneUI](https://vaneui.com) code: the boolean-prop API (`<Button primary lg filled>`), layout, forms, overlays, theming and dark mode, and the mistakes agents make when they guess from other libraries.

**[VaneUI docs](https://vaneui.com/docs)** · **[VaneUI on GitHub](https://github.com/vaneui/vaneui)** · **[MCP server](https://github.com/vaneui/mcp)** · **[llms.txt](https://vaneui.com/llms.txt)**

## Install

In any agent that supports skills (Claude Code, Cursor, Codex, GitHub Copilot, Gemini CLI and others):

```bash
npx skills add vaneui/skills
```

The command asks which agents to install for and whether to install for this project or for your user. Add `-g` to install for your user, or `--agent claude-code cursor` to pick the agents.

In Claude Code, the plugin installs the skill together with the [VaneUI MCP server](https://github.com/vaneui/mcp):

```
/plugin marketplace add vaneui/skills
/plugin install vaneui@vaneui
```

## Skills

| Skill | What it does |
|---|---|
| [`vaneui`](./plugins/vaneui/skills/vaneui/SKILL.md) | Writes and fixes React UI with `@vaneui/ui`. Loads when a project depends on `@vaneui/ui` or `@vaneui/md`, or when you ask for UI built with VaneUI. |

The agent sees only the skill's name and description until a task needs it. Then it reads `SKILL.md` (about 5,000 tokens) and opens a reference page only when it needs one: one page per component with every prop and default, the full usage guide, the Tailwind class to prop mapping, and the theming, dark mode, forms and Next.js guides.

## What changes with the skill

The same prompt (an account settings page with a profile form and three plan cards) and the same model, at phone width. Without the skill, the agent padded the form twice in one run and let the plan cards shrink in the other. With it, the cards line up and fill the width.

<img alt="Three phone screenshots of the same account settings page. Without the skill, run 1: the form card is wider than the plan cards. Without the skill, run 2: the plan cards shrink to their content and center. With the skill: the form and the plan cards share one width." src=".github/assets/with-and-without-skill.png" width="760">

## Skill, MCP server or llms.txt

| | Skill | [MCP server](https://github.com/vaneui/mcp) | [llms.txt](https://vaneui.com/llms.txt) |
|---|---|---|---|
| Set up | one command, for many agents | one config entry per agent | nothing |
| When the agent uses it | on its own, when the task matches | when it decides to call a tool | when it is told to fetch the URL |
| Works offline | yes | yes | no |
| Gives the agent | rules up front, references on demand | search and exact props on demand | the whole docs site |

They work together: the skill tells the agent how to write VaneUI code and points it at the MCP tools when they are connected.

## How the references stay current

`plugins/vaneui/skills/vaneui/references/` is generated. `scripts/sync-references.mjs` rebuilds it from the docs corpus of the [VaneUI MCP server](https://github.com/vaneui/mcp), which follows the latest stable `@vaneui/ui` release, and the `Sync the Skill References` workflow runs it every day and commits any change. `SKILL.md` is written by hand.

## Contributing

Run the checks before you open a pull request:

```bash
node scripts/check.mjs
npx -y skills@1 add . --list
claude plugin validate .
```

Do not edit `references/` by hand: fix the docs in [vaneui/vaneui](https://github.com/vaneui/vaneui) or [vaneui/web](https://github.com/vaneui/web), or the sync script. Changes are listed in the [changelog](./CHANGELOG.md).

## License

[MIT](./LICENSE)
