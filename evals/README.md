# Agent tests

Each test gives a coding agent the same prompt in a fresh project, once without the skill under test and once with it, several times each, and measures what it wrote. The prompts are in `prompts/`.

## How a run is measured

1. Make a project folder with a `package.json` (and `node_modules` for the VaneUI test, so the agent can read the types). Copy the skills under test into `.claude/skills/`.
2. Run the agent on the prompt from that folder:

   ```bash
   claude -p "$(cat prompt.txt)" --permission-mode acceptEdits \
     --allowedTools "Read,Write,Edit,Glob,Grep,Skill" --output-format stream-json --verbose > run.jsonl
   ```

   `run.jsonl` records whether the agent loaded a skill (a `Skill` tool call).
3. Render what it wrote in a small Vite app (with Tailwind CSS v4 and `@vaneui/ui` for the VaneUI test), then run `ui-check` on the page and, for VaneUI code, the `vaneui-review` checker and the TypeScript compiler.

The agent may not run commands in these tests, so it cannot use `ui-check` on its own work; the tests measure what the instructions change.

## Results, 2026-11-19

Same model and settings in every run.

### VaneUI dashboard (`prompts/vaneui-dashboard.txt`)

| Skills | Runs | Browser findings per run | Broken on a phone | Checker findings | Type errors |
|---|---|---|---|---|---|
| `vaneui` | 4 | 7, 0, 1, 1 | 1 (the page scrolls sideways, a price wraps as "$54,92" and "0") | 0 | 0 |
| `vaneui` and `vaneui-layout` | 4 | 0, 0, 0, 0 | 0 | 0 | 1 (`flex1` on `Text`, now covered in the skill) |

All four runs with `vaneui-layout` loaded it and followed the dashboard recipe. Three of the four runs without it used `<Badge danger filled>`, whose text measures 3.9:1 against its red fill, under the 4.5:1 that small text needs; that was a library color, not a skill problem, and `@vaneui/ui` 1.6.2 fixed it.

### Orders page in plain React and CSS (`prompts/orders.txt`, `prompts/orders-terse.txt`)

| Skills | Runs | Loaded the skills | Browser findings | Breakpoints per run | Table as cards on a phone | Reduced motion |
|---|---|---|---|---|---|---|
| none (4 terse, 2 natural prompts) | 6 | | 1 (low contrast) | 1 | 0 of 6 | 0 of 6 |
| `frontend-development`, `responsive-layout`, `ui-check` (2 natural prompts, 2 that name the skills) | 4 | 4 of 4 | 0 | 3 | 1 of 4 | 2 of 4 |

The plain page is a case the model already handles well, so the gain is small: more breakpoints, phone-specific choices, nothing broken either way. Loading is the larger effect. With `orders-terse.txt` ("Only write those two files"), the agent did not load the general skills in any of the 4 logged runs; with the natural request in `orders.txt` it loaded them in 2 of 2, and naming the skills in the prompt loaded them in 2 of 2.
