---
name: ui-check
description: "Check a web page the way a person sees it, at phone, tablet and desktop widths. Opens the page in a real browser at 360, 768, 1024 and 1280px, saves screenshots, and reports horizontal overflow, clipped text, words split across lines, table values that wrap, squeezed icons, small tap targets, controls without a name, a missing main landmark, alerts read out on page load, low text contrast, cards that leave the page column, focus you cannot see and console errors. It also measures the design: font families, sizes, colors and spacing a step apart, uneven gaps, edges a few pixels out of line and numbers aligned left in a table, with a summary of every font, size, color, radius and shadow in use. Use after building or changing a page or component, when someone says a layout looks wrong on mobile, and before calling UI work done. Works with any framework."
---

# UI check

Code that compiles can still break on a phone. Check the rendered page, at the widths people use, before you call UI work done.

## Run it

1. Start the app the way the project does (`npm run dev`, `npm run preview`, a component preview page) and note the URL of the page you changed. A static `.html` file can be passed as a path.
2. Run the script from the project root:

   ```bash
   node <skill-dir>/scripts/ui-check.mjs http://localhost:5173/settings
   ```

   `<skill-dir>` is the folder that holds this file. Options: `--widths 360,768,1024,1280` (the default), `--dark` (render with a dark color scheme), `--out <dir>` (screenshots, `.ui-check/` by default), `--json`, `--strict` (exit 1 when there are findings).
3. If it says Playwright is missing, install it in the project (`npm install --save-dev playwright`, then `npx playwright install chromium`) or ask before adding a dependency.
4. Look at the screenshots, at least the 360px one. The script catches the common failures, not taste: a page can pass and still look wrong.

## Read the findings

Each finding names the widths, the rule, the element (a short selector plus its text) and what is wrong.

| Rule | What it means | Usual fix |
|---|---|---|
| `overflow` | The page scrolls sideways. The element named runs past the window. | A fixed width, a long unbroken string, a row that does not wrap or stack. Use a max width, `min-width: 0` on flex children, wrapping or stacking. |
| `clipped-text` | Text is cut off by `overflow: hidden` with no ellipsis or line clamp. | Let the box grow, wrap the text, or truncate on purpose with an ellipsis and the full text in a tooltip or title. |
| `split-word` | A short word or number breaks across two lines (a price that wraps as "$54,92" and "0"), because its box is too narrow at that width. | Give it more room (fewer columns), a smaller size on narrow widths, or keep it on one line. |
| `wrapped-cell` | In a table, a short value with digits (an ID, a date, an amount) wraps onto two lines, as "INV-" and "2041". One finding per column. | Keep the column on one line (`white-space: nowrap`) and let the table scroll inside its own box when it no longer fits, or turn the rows into stacked cards on a phone. |
| `squeezed-icon` | An icon (an SVG or an image up to 64px) is drawn in a box that does not fit its shape, usually an icon in a flex row that shrank to make room for the text beside it. | Stop it from shrinking (`flex-shrink: 0`, or the library's icon component), or stack the row on a phone. |
| `tap-target` | A control is smaller than 24 by 24px on a touch width (WCAG 2.5.8). A label that wraps the control counts as part of it. A box that scrolls and has a `tabindex` only for the keyboard (a code block, a wide table) is not a control. | Pad the control or its label. Aim for 44px on primary actions. |
| `no-name` | A button, link or field has no accessible name. | Visible text, a `<label>`, or `aria-label` on icon-only buttons. |
| `no-label` | A field has only a placeholder. | A visible label; keep the placeholder for an example value. |
| `no-main` | The page has no `main` landmark, so screen reader users cannot jump to its content. | Put the page's own content in one `<main>`. A component preview page without one is fine. |
| `alert-on-load` | Text with `role="alert"` (or `aria-live="assertive"`) is already on the page when it loads, so screen readers read it out at once, over everything else. One finding counts them all. | A notice or banner takes `role="status"` or no live region. Keep `role="alert"` for a message that answers what the user just did, such as a failed save. A page of alert examples trips it on purpose. |
| `contrast` | Text contrast is under 4.5:1 (3:1 for large text). Text on images or gradients is skipped. | Darken the text or lighten the background, in both color schemes. |
| `off-column` | On a phone, a card or panel spans different edges from the other blocks in the page column, usually because it sits inside a second padded wrapper or escapes one. | Remove the extra inset or the negative margin, so blocks share one column. |
| `uneven-edges` | Blocks stacked in one column have different widths, usually a row that stacked on a phone while its items kept their content width. | Stretch the items when the row stacks (`align-items: stretch`, or the library's equivalent). |
| `focus-hidden` | Tabbing to the element changes nothing visible. Checked at the widest width, on the first 40 focusable elements. | A `:focus-visible` outline or ring with enough contrast. Never remove an outline without a replacement. |
| `console-error` | The page logged an error while loading. | Fix it; errors often mean a part of the page did not render. |
| `control-font` | A button, field or select renders in the browser's own font (13.33px Arial) instead of the page's. | `font: inherit` on form controls, or the library's control component. |
| `font-families` | The page uses more than 3 font families. | Most pages need 2 or 3: text, headings, code. Remove the extra ones or map them to the same family. |
| `near-sizes` | A font size is used a few times less than 1.5px from a common one in the same family (13px next to 14px). | Use the common size; usually one element skipped the type scale. |
| `near-colors` | Two colors in use are almost the same (a difference under 1.5 in CIE76 ΔE), such as gray-700 from two palette versions. | Pick one and use the token everywhere. |
| `off-grid-spacing` | A margin, padding or gap of 8px or more is not a multiple of 2px (13px, 9px). Values that follow the font size (`em`) are left out. | Use a value from the spacing scale. |
| `uneven-gaps` | Three or more items of the same kind, in a column or a row, have gaps that differ by more than 2px. | Space them with one gap on the parent instead of margins on single items. |
| `misaligned` | A block's start edge is 2 to 4px off an edge that 3 or more blocks beside it share. | A stray margin, padding or border width; line it up with the others. |
| `number-align` | A table column holds amounts or numbers that differ in length but is aligned left, so the digits do not line up. Lengths and durations in a reference table (`12px`, `200ms`) are left out. | Right-align the column and its header, with tabular figures (`font-variant-numeric: tabular-nums`). |

The design rules (`control-font` to `number-align`) are about consistency, not breakage, so weigh them: a near size inside a code sample or a 1px hairline offset can be on purpose.

## Read the design summary

After the findings the script prints `Design at <widest>px`: every font family, size, weight, text, background and border color, radius, shadow and spacing value on the page, each with how often it is used (`--json` puts it under `design`, for each width). Read it as an inventory. A long tail of sizes or colors used once or twice is where the design drifts; compare it with the project's tokens or theme, and fold the stray values into the scale.

Fix what is real, run the script again, and look at the new screenshots. A finding can be a false positive (a decorative block that is meant to be inset, a tap target inside dense data where 24px does not fit): say so when you report back rather than silently skipping it.

## When a component library is in use

Make the fix through the library: its props, variants or theme, not by layering CSS or utility classes over its components. If the project has a skill for its component library, follow that skill's rules for how to write the fix. For VaneUI, the `vaneui-review` skill also checks the source code.

## Report back

Say which page and widths you checked, what you fixed, and what remains with a reason. Attach or point to the screenshot that shows the main change.
