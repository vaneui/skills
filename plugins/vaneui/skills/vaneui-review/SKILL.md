---
name: vaneui-review
description: Review React code that uses VaneUI (@vaneui/ui) and fix what it finds. Runs a checker that reports each problem with its file and line (props that repeat a default, Tailwind classes that have a prop, a padded Stack inside a padded Card, a stacked Row whose cards shrink on phones, a Field with no control, icon buttons without a name, buttons that submit a form by accident), then checks the rendered page at phone, tablet and desktop widths. Use when asked to review, audit, clean up or fix VaneUI UI, when a VaneUI layout looks wrong on mobile, and as the last step after writing VaneUI code.
---

# Review VaneUI code

Two passes: the source, then the rendered page. The `vaneui` skill holds the rules this review enforces; read it first if it is installed and not loaded yet.

## 1. Check the source

Run the checker from the project root on the files you changed, or on `src`:

```bash
node <skill-dir>/scripts/vaneui-check.mjs src
```

`<skill-dir>` is the folder that holds this file. It needs the `typescript` package, which TypeScript projects already have; in a plain JavaScript project install it as a dev dependency or ask first. Add `--json` for machine-readable output and `--strict` to exit 1 on findings. Only components imported from `@vaneui/ui` are checked, so a local `Button` or the router's `Link` is left alone.

| Rule | What it means | Fix |
|---|---|---|
| `redundant-default` | A prop repeats the component's default (`<Row itemsCenter>`, `<Button sm>`). | Remove it. |
| `class-has-prop` | `className` holds a class that a prop covers: `font-bold`, `items-center`, a color class, a font size, `gap-*` or `p-*`. | Use the prop: `fontBold`, `itemsStart`, an appearance (`danger`, `success`), a size (`lg`), `noGap`. Classes with no prop (widths, `px-*` only, positioning) are fine. |
| `double-padding` | A `Stack` sits inside a padded `Card` or `Stack`, or in a part of a Card or Modal (`CardBody`, `ModalBody`...). It adds a second inset, so on a phone this block is narrower than its neighbours. | Use `Col`, which has the same gap and no padding. |
| `stacked-row-shrinks` | `Row mobileStack` (or `tabletStack`) keeps `itemsCenter`, so cards shrink to their content and center once stacked. | Add `itemsStretch`, or `wFull` on each child. |
| `field-no-control` | `<Field label="...">` with no `type`, no control prop and no child renders only the label. | Add `type="text"` (or `email`, `password`...), a control prop (`textarea`, `select`, `checkbox`, `switch`) or put the control inside. |
| `no-name` | An `IconButton` or `ModalCloseButton` has no accessible name, or a `Spinner` or `Progress` has no label. One with `aria-hidden` is left alone, since the control around it gives the name. | Add `aria-label`. |
| `button-type` | A `Button` inside a form has no `type`, so the browser treats it as submit. | `type="button"` on every button that does not submit, `type="submit"` on the one that does. |
| `clickable-card` | `<Card onClick>` cannot be reached with the keyboard. | `href` for navigation; a `Button` inside for an action. |
| `nested-interactive` | A button or link sits inside another link or button, including a `Card` with `href`. | One element: `<Button href="/docs" tag={Link}>`. |
| `raw-layout` | A `div` with `flex` or `grid` classes in a file that already uses VaneUI. A grid template that no Grid component has (`grid-cols-[1fr_auto]`, more than six columns, `grid-rows-*`) is left alone. | `Row`, `Col`, `Stack` or `Grid2` to `Grid6`. |

Fix every finding unless it is intended, run the checker again until it is clean, and mention any finding you kept on purpose and why.

The checker reads code, not intent. Read the changed files once more for what it cannot see:

- Defaults set through `ThemeProvider themeDefaults` change what counts as a default. A prop that turns a theme default back on is not redundant.
- A Button beside an Input should have the same size. Both default to `sm`, so give them the same size prop when you change one (`<Button md>` next to `<Input md>`).
- Fields in one `Row` where only some have help or error text need `<Row itemsStart>`.
- Overlays (`Modal`, `Popup`, `Menu`, `Tooltip`) render in a portal. They take the `data-theme`, direction, seed colors and corner scales of the place they open from, but other tokens set on a wrapper (a `--color-*` under a class of your own) do not reach them: those belong on a `data-theme` selector or on `:root`.
- On a filled `Card`, `Section` or `Alert`, a `ghost` component takes the fill's colors, so `<Button ghost danger>` there does not look like a danger action. Use an outline or filled `Button` for a colored action on a fill.
- Only one stylesheet: `@vaneui/ui/css`, or `@vaneui/ui/tokens` plus `@vaneui/ui/vars` in a Tailwind build. Never both setups.
- An `Alert` that is on the page when it loads (a notice, a banner) takes `polite`. The default `role="alert"` makes a screen reader read it out at once, over everything else; keep it for a message that answers what the user just did, such as a failed save.

The checker and this list cover VaneUI's own rules, not the whole review. Still read the page as for any review: what each control does, what a screen reader hears (a `main` landmark, headings in order, decorative icons hidden), and whether the content is right.

## 2. Check the rendered page

Static checks miss what only shows up in the browser. If the `ui-check` skill is installed, run its script on the page you changed. Otherwise open the page at 360, 768, 1024 and 1280px and look:

- Nothing scrolls sideways and no text is cut off.
- On a phone, cards and panels share the same left and right edges, and stacked cards fill the width.
- Each tab stop shows a visible focus ring.
- Light and dark mode both read well, if the app has both.

VaneUI breakpoints are desktop-first: `mobile*` props apply below 768px, `tablet*` below 1024px and `desktop*` below 1280px. Check one width on each side of the breakpoint the page uses.

## Report back

List what you fixed by rule, what you left and why, and the widths you checked.
