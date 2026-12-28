# CLAUDE.md — vaneui/skills

## What this is

Agent skills for coding agents that build web UI, installed with `npx skills add vaneui/skills` or as Claude Code plugins (`/plugin marketplace add vaneui/skills`, then `/plugin install vaneui-web@vaneui` and `/plugin install vaneui@vaneui`). The repository root is the plugin marketplace, and it lists two plugins:

- `plugins/vaneui-web/`: skills for any framework or component library (`frontend-development`, `responsive-layout`, `ui-check`). They state outcomes and checks, never a library's classes or props, and defer to a component library's own skill for how to write the code.
- `plugins/vaneui/`: skills for VaneUI (`vaneui`, `vaneui-layout`, `vaneui-review`) and the `@vaneui/mcp` docs server (`plugins/vaneui/.mcp.json`).
- `plugins/<plugin>/skills/<name>/SKILL.md`: one folder per skill. `skills.sh.json` points the skills CLI at both skill folders, and Claude Code finds them through the plugins. Skill names are unique across the plugins.
- `.claude-plugin/marketplace.json`: the marketplace. Each `plugins/<plugin>/.claude-plugin/plugin.json` has no `version` on purpose, so installed plugins follow the latest commit (the references change daily).
- A plugin's `name` is its install id (`vaneui-web@vaneui`). To rename a plugin, add the old name to `renames` in `marketplace.json` so installed copies move over, and keep the old entries there. `vaneui-web` was `web-ui` until 2026-12.
- Scripts live in the skill that uses them: `ui-check/scripts/ui-check.mjs` (needs `playwright` in the project it checks) and `vaneui-review/scripts/vaneui-check.mjs` (needs `typescript`; reads the generated `vaneui-data.json` next to it).
- `tests/`: fixtures and `run.mjs`, which runs both scripts against them and runs the checker on the `vaneui-layout` recipes.
- `evals/`: prompts and dated results of agent tests run with and without skills. Rerun them after a large change to a skill and add the new results.
- `.github/assets/`: the README banner (light and dark) and the social preview image, which GitHub only takes as an upload in the repository settings.

## Commands

```bash
node scripts/check.mjs                                # frontmatter, SKILL.md length, reference paths, links that stay in the skill
node tests/run.mjs                                    # both checker scripts against the fixtures (needs typescript and playwright)
node scripts/check-comments.mjs                       # fails on a comment longer than one line of 120 characters (needs typescript)
npx tsc -p .                                          # type-check the scripts' JSDoc (needs typescript, playwright and @types/node)
node scripts/sync-references.mjs ../mcp/resources     # rebuild the references from a vaneui/mcp checkout
node scripts/pin-mcp-version.mjs 1.3.11                # pin the @vaneui/mcp version in plugins/vaneui/.mcp.json
npx -y skills@1 add . --list                          # what the skills CLI finds
claude plugin validate .                              # marketplace and plugin manifests
```

Run `check.mjs`, `check-comments.mjs`, `tests/run.mjs`, `npx tsc -p .` and `claude plugin validate .` before every commit.

## Rules

- **Comments are one line.** A comment has at most 120 characters and says only why, when the code cannot. Make the code clear first: a better name, a small function. No history, no measurements, no retelling of the code; those go in the commit message. A JSDoc has one line for its text and one per tag. `scripts/check-comments.mjs` fails on a longer one.
- Scripts are plain `.mjs` that run with `node` and need no build step, because a skill is copied into a project as a folder. Type them with JSDoc (`@param`, `@typedef`, `@type`); `tsconfig.json` checks them with `strict` on, and a new script goes in its `include`.
- `plugins/vaneui/skills/vaneui/references/` and `plugins/vaneui/skills/vaneui-review/scripts/vaneui-data.json` are generated. Never edit them by hand: fix the source (the vaneui docs or the vaneui/mcp corpus) or `scripts/sync-references.mjs`.
- `plugins/vaneui/.mcp.json` starts an exact `@vaneui/mcp` version, because the Claude plugin directory blocks an `npx` package without one. The sync workflow moves it to the latest npm release every day, and `check.mjs` fails on an unpinned `npx` package.
- A skill is installed as one folder, so it never links outside its folder. Name another skill in plain text ("the `ui-check` skill") instead.
- `frontend-development` is derived from Anthropic's Apache 2.0 `frontend-design` skill. Keep its `LICENSE.txt`, and record further changes in its `NOTICE.md`.
- Every `vaneui-layout` recipe is one complete component. After changing one, render it at 360, 768, 1024 and 1280px and run `ui-check` on it; `tests/run.mjs` runs the code checker on all of them.
- `SKILL.md` is hand-written. Keep it under 500 lines (it is loaded in full when the skill fires) and keep the rules in it true for the latest stable `@vaneui/ui`. When the library changes a default or a prop name, update `SKILL.md` in the same release cycle.
- A skill's `name` matches its folder name, in kebab-case. Its `description` says what it does and when to use it, under 1024 characters. Write each frontmatter field on one line, and put a value in double quotes when it holds `: ` or ` #`: the Claude plugin directory blocks a skill whose frontmatter a YAML parser rejects, while Claude Code itself loads it. `check.mjs` enforces this.
- Each plugin has a square icon at `.claude-plugin/icon.png` (512 to 2048px, solid background so it shows on light and dark pages), named in `plugin.json` with its `documentationUrl` and `supportUrl`. The directory takes the icon only once, when the plugin is first submitted.
- The VaneUI component rules apply to every example: VaneUI props, not Tailwind classes, and no props that repeat a default.

## Third-party UI frameworks

Do not name third-party UI frameworks or component libraries anywhere in this repository, and do not link to them. Describe the technical behavior generically instead.

## Nothing private in GitHub content

Nothing private goes into anything pushed to or posted on GitHub: code comments, committed files, commit messages, branch names, PR titles and descriptions, PR / issue / review comments, and releases and release notes.

- No personal data: no real names, email addresses or phone numbers of the user or anyone else. GitHub `@handles` are fine.
- PR attribution keeps only the `claude-projects-attribution` marker line. Drop the `_Requested by **<name>**_` line and its project thread link.
- No claude.ai session, thread, project or artifact links; no links into private repos, dashboards or docs.
- No local paths: no absolute drive or home-directory paths, temp or scratchpad dirs, or Claude project-file paths. Use repo-relative paths, or `../<repo>` for a sibling checkout.
- Commit messages carry no `Claude-Session:` trailer.

## Attribution

- Never write "Generated with Claude Code" or "Generated by Claude Code" in PR descriptions, comments, commit messages, release notes or files.
