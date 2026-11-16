# VaneUI plugin

Teaches Claude Code to write React UI with [VaneUI](https://vaneui.com) (`@vaneui/ui`): the boolean-prop API, layout, forms, overlays, theming and dark mode.

- **Skill `vaneui`**: loads when a project depends on `@vaneui/ui` or `@vaneui/md`, or when you ask for UI built with VaneUI. One reference page per component lists every prop and default.
- **MCP server `vaneui`**: the [VaneUI docs server](https://github.com/vaneui/mcp) (`npx -y @vaneui/mcp`), for docs search and exact props.

Install:

```
/plugin marketplace add vaneui/skills
/plugin install vaneui@vaneui
```

Other agents can install the skill alone with `npx skills add vaneui/skills`.
