---
name: ui-check
description: Check a web page the way a person sees it, at phone, tablet and desktop widths. Opens the page in a real browser at 390, 768, 1024 and 1280px, saves screenshots, and reports horizontal overflow, clipped text, words split across lines, small tap targets, controls without a name, low text contrast, cards that leave the page column, focus you cannot see and console errors. Use after building or changing a page or component, when someone says a layout looks wrong on mobile, and before calling UI work done. Works with any framework.
---

# UI check

Code that compiles can still break on a phone. Check the rendered page, at the widths people use, before you call UI work done.

## Run it

1. Start the app the way the project does (`npm run dev`, `npm run preview`, a component preview page) and note the URL of the page you changed. A static `.html` file can be passed as a path.
2. Run the script from the project root:

   ```bash
   node <skill-dir>/scripts/ui-check.mjs http://localhost:5173/settings
   ```

   `<skill-dir>` is the folder that holds this file. Options: `--widths 390,768,1024,1280` (the default), `--dark` (render with a dark color scheme), `--out <dir>` (screenshots, `.ui-check/` by default), `--json`, `--strict` (exit 1 when there are findings).
3. If it says Playwright is missing, install it in the project (`npm install --save-dev playwright`, then `npx playwright install chromium`) or ask before adding a dependency.
4. Look at the screenshots, at least the 390px one. The script catches the common failures, not taste: a page can pass and still look wrong.

## Read the findings

Each finding names the widths, the rule, the element (a short selector plus its text) and what is wrong.

| Rule | What it means | Usual fix |
|---|---|---|
| `overflow` | The page scrolls sideways. The element named runs past the window. | A fixed width, a long unbroken string, a row that does not wrap or stack. Use a max width, `min-width: 0` on flex children, wrapping or stacking. |
| `clipped-text` | Text is cut off by `overflow: hidden` with no ellipsis or line clamp. | Let the box grow, wrap the text, or truncate on purpose with an ellipsis and the full text in a tooltip or title. |
| `split-word` | A short word or number breaks across two lines (a price that wraps as "$54,92" and "0"), because its box is too narrow at that width. | Give it more room (fewer columns), a smaller size on narrow widths, or keep it on one line. |
| `tap-target` | A control is smaller than 24 by 24px on a touch width (WCAG 2.5.8). A label that wraps the control counts as part of it. A box that scrolls and has a `tabindex` only for the keyboard (a code block, a wide table) is not a control. | Pad the control or its label. Aim for 44px on primary actions. |
| `no-name` | A button, link or field has no accessible name. | Visible text, a `<label>`, or `aria-label` on icon-only buttons. |
| `no-label` | A field has only a placeholder. | A visible label; keep the placeholder for an example value. |
| `contrast` | Text contrast is under 4.5:1 (3:1 for large text). Text on images or gradients is skipped. | Darken the text or lighten the background, in both color schemes. |
| `off-column` | On a phone, a card or panel spans different edges from the other blocks in the page column, usually because it sits inside a second padded wrapper or escapes one. | Remove the extra inset or the negative margin, so blocks share one column. |
| `uneven-edges` | Blocks stacked in one column have different widths, usually a row that stacked on a phone while its items kept their content width. | Stretch the items when the row stacks (`align-items: stretch`, or the library's equivalent). |
| `focus-hidden` | Tabbing to the element changes nothing visible. Checked at the widest width, on the first 40 focusable elements. | A `:focus-visible` outline or ring with enough contrast. Never remove an outline without a replacement. |
| `console-error` | The page logged an error while loading. | Fix it; errors often mean a part of the page did not render. |

Fix what is real, run the script again, and look at the new screenshots. A finding can be a false positive (a decorative block that is meant to be inset, a tap target inside dense data where 24px does not fit): say so when you report back rather than silently skipping it.

## When a component library is in use

Make the fix through the library: its props, variants or theme, not by layering CSS or utility classes over its components. If the project has a skill for its component library, follow that skill's rules for how to write the fix. For VaneUI, the `vaneui-review` skill also checks the source code.

## Report back

Say which page and widths you checked, what you fixed, and what remains with a reason. Attach or point to the screenshot that shows the main change.
