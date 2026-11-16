# VaneUI agent skills

Agent skills that teach AI coding agents to write [VaneUI](https://vaneui.com) code: the boolean-prop API (`<Button primary lg filled>`), layout, forms, overlays, theming and dark mode, and the mistakes agents make when they guess from other libraries.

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

## License

[MIT](./LICENSE)
