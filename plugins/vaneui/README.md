# VaneUI plugin

Teaches Claude Code to write React UI with [VaneUI](https://vaneui.com) (`@vaneui/ui`).

- **Skill `vaneui`**: the boolean-prop API, layout, forms, overlays, theming and dark mode. Loads when a project depends on `@vaneui/ui` or `@vaneui/md`, or when you ask for UI built with VaneUI. One reference page per component lists every prop and default.
- **Skill `vaneui-layout`**: whole screens built with VaneUI that hold up on phones, with eight complete recipes.
- **Skill `vaneui-review`**: a checker that reports VaneUI mistakes with file and line, then a check of the rendered page. Needs `typescript` in the project.
- **MCP server `vaneui`**: the [VaneUI docs server](https://github.com/vaneui/mcp), for docs search and exact props. The plugin starts an exact release (`npx -y @vaneui/mcp@<version>` in `.mcp.json`), which a daily job moves to each new release. `npx` downloads it from npm the first time; the server then reads the docs it ships with and makes no network requests.

Install:

```
/plugin marketplace add vaneui/skills
/plugin install vaneui@vaneui
```

The `vaneui-web` plugin in the same marketplace adds the general skills: `/plugin install vaneui-web@vaneui`. `vaneui-review` uses its `ui-check` script for the rendered check when it is installed.

Other agents can install the skills with `npx skills add vaneui/skills --skill vaneui vaneui-layout vaneui-review`.
