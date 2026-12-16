---
name: vaneui-layout
description: Lay out pages and screens with VaneUI (@vaneui/ui) so they hold up at phone, tablet and desktop widths. Gives the page column, spacing and responsive props to use, and eight complete recipes (app shell, settings, dashboard, list and detail, data table, pricing, sign-in, landing sections) that render without layout bugs at 360 to 1280px. Use when building a new page or screen with VaneUI, restructuring a VaneUI layout, or fixing one that breaks on mobile.
---

# VaneUI layout

The `vaneui` skill covers components and props; this one covers how a whole screen is put together with them, so the result works on a phone as well as on a desktop. Each recipe in `references/recipes/` is one complete component, rendered and checked at 390, 768, 1024 and 1280px.

## 1. Start from a recipe

Name what the screen is for and open the closest recipe. Copy its structure, then change the content.

| Screen | Recipe | What it shows |
|---|---|---|
| App shell | [app-shell.md](references/recipes/app-shell.md) | Sticky header, sidebar that becomes a menu below 1024px |
| Settings | [settings.md](references/recipes/settings.md) | Section nav that becomes tabs, form cards, danger zone |
| Dashboard | [dashboard.md](references/recipes/dashboard.md) | Stat cards 4, 2, 2; chart beside a list; table in a card |
| List and detail | [list-detail.md](references/recipes/list-detail.md) | Two panes on desktop, two screens on a phone |
| Data table | [data-table.md](references/recipes/data-table.md) | Filters, table on desktop, one card per row on a phone |
| Pricing | [pricing.md](references/recipes/pricing.md) | Equal-height plan cards with buttons at the bottom |
| Sign-in | [sign-in.md](references/recipes/sign-in.md) | One narrow card centered in the window |
| Landing sections | [landing.md](references/recipes/landing.md) | Header, hero, feature grid, call-to-action band, footer |

The recipes are written for a project with its own Tailwind v4 build (the setup in the `vaneui` skill), and they use a few classes that no prop covers, such as `max-w-sm`. The prebuilt `@vaneui/ui/css` holds only the classes VaneUI's own components use, so with it alone a class it does not hold does nothing, and the sign-in card fills the window. In a project without Tailwind, write them as `style`: `style={{ maxWidth: "24rem" }}`.

If the `responsive-layout` skill is installed, its patterns show the same screens as desktop and phone sketches.

## 2. One page column, one inset

```tsx
<Section>                    {/* full-width band, pads the sides */}
  <Container itemsStretch>   {/* max width, centered; children fill it */}
    <Col lg>                 {/* the blocks of the page, no padding */}
      ...
    </Col>
  </Container>
</Section>
```

- Every block shares the `Container`'s edges. A band with a background (`<Section primary filled>`) spans the window; its content still goes in a `Container`.
- Without `itemsStretch`, `Container` and `Section` shrink their children to content width.
- One inset per level. `Section`, `Card` and `Stack` pad; `Container`, `Col`, `Row` and `Grid*` do not. Inside a padded surface use `Col`, never `Stack`. Use `Stack` only for a padded region that sits outside any other padded surface, such as a sidebar or the `main` area of an app shell.
- In an app shell the page fills the window instead: `Col noGap minHDvh` > header `Row` and a `Row noGap itemsStretch flex1` holding the sidebar `Stack` and the `main` `Stack`.

## 3. Spacing comes from size props

`gap` is on by default and follows the size, so the size of a `Col` or `Row` is the spacing scale. Do not add `gap-*` or margin classes.

| Size | Use for |
|---|---|
| `Col xs` | A label and its value, a heading and its one-line description |
| `Col sm` | Items in one group: rows of a list, a heading above its card |
| `Col` (md) | Fields in a form, content in a card |
| `Col lg` | Sections of a page |
| `Row xl` | Two halves of a hero |

Items in a group sit closer together than groups do. `noGap` for lists of `NavLink`s, which carry their own padding.

## 4. Decide what every row does on a phone

VaneUI is desktop-first: a `mobile*` prop applies below 768px, `tablet*` below 1024px, `desktop*` below 1280px.

| Behaviour | Props | Watch for |
|---|---|---|
| Stack | `<Row mobileStack itemsStretch>` or `tabletStack` | Without `itemsStretch` the stacked children shrink and center. Buttons stay fit width: add `mobileWFull` to each. |
| Wrap | `<Row flexWrap>` | Title and action rows (`justifyBetween flexWrap`), chips, badges. |
| Scroll inside | `overflowXAuto` on the `Row` or `Card` | Tab rows (`NavLink indicatorBottom ghost sharp wFit`) and tables. The page itself never scrolls sideways. |
| Hide and replace | `tabletHide` on one, `tabletShow` on the other | A sidebar and a menu `IconButton`, a table and a card list. Build both from the same array. |

Pick the breakpoint by what fits: two cards side by side need about 700px (`mobileStack`); a sidebar plus content needs about 1000px (`tabletStack` or `tabletHide`).

## 5. Widths

- Content that should take the free space: `flex1` plus `minW0`, so long words and tables shrink it instead of widening the page.
- `flex1` and `noShrink` work on layout, form and interactive components, and on `Text`, `Title`, `Link` and `Divider` too: `<Text flex1>` takes the free room in a `Row`, `<Text noShrink>` keeps a short label whole, `<Divider flex1 />` draws a line to the end of the row.
- A side column with a fixed width: `noShrink` plus a width class (`w-60`, `w-80`), and `tabletHide` or `tabletWFull` once the row stacks.
- `Button`, `Badge` and `NavLink wFit` are fit width; `Input`, `Select` and `NavLink` are full width. A `Select` beside a search `Input` needs `wFit noShrink`, or the two push the row past the window. Add `mobileWFull` when the row stacks.
- Readable widths: a form column `max-w-2xl`, a sign-in card `wFull max-w-sm`.
- A `SegmentedControl` never runs past its container: in a phone's card its segments shrink and a long label ends in an ellipsis. Keep each label to a short word (`Day`, `Week`), or give the control `wFull` on a row of its own.
- Grids collapse on their own: `Grid2` 2, 2, 1; `Grid3` 3, 2, 1; `Grid4` 4, 2, 2; `Grid5` 5, 3, 2; `Grid6` 6, 4, 2 (desktop, tablet, phone). Pick the grid whose counts the item count fills. `noCollapse` keeps the count at every width (three short figures stay three across on a phone), and `autoFit` fits the columns to the grid's own width, at least `--grid-min` (12rem) wide, for a grid in a sidebar or a card. Change one step with a class only when neither fits: `Grid3 className="max-tablet:grid-cols-1"` goes 3, 1, 1. `noCollapse` and `autoFit` need `@vaneui/ui` 1.12.0.
- Rows of cards share a height through `itemsStretch`. To line up buttons at the bottom, give the part above them `Col flex1`.

## 6. Heights

Never fix the height of anything that holds content. Use `minHDvh` (`min-height: 100dvh`) for a full-window screen, `aspectVideo` (or `aspectSquare`) for a visual, and let cards grow with their content.

## 7. Classes that are fine

These have no prop, so `className` is the right place: widths and max widths (`w-80`, `max-w-sm`), `aspect-*`, `z-10`, `whitespace-nowrap` on a `Td`, and a grid count step that `noCollapse` and `autoFit` do not cover (`max-tablet:grid-cols-1`). Everything else goes through props; see the `vaneui` skill. Since `@vaneui/ui` 1.9.0 that includes `min-w-0` (`minW0`), `tabular-nums` (`tabularNums`), `align-middle` on table cells (`alignMiddle` on the `Table`) and per-row border lines in a list (`divided` on the `Col`), and since 1.12.1 `min-h-dvh` (`minHDvh`) and `text-balance` for headlines (`textBalance`). With the prebuilt `@vaneui/ui/css` and no Tailwind build, some of them do nothing (`max-w-sm`): give those as `style` instead (see section 1).

## 8. Check before you finish

1. If the `vaneui-review` skill is installed, run its checker on the files you changed. It reports a `Stack` inside a padded surface, a stacked `Row` whose cards shrink, and classes that have a prop.
2. Open the page at 360, 768, 1024 and 1280px, and one pixel below each breakpoint you used (767, 1023). With the `ui-check` skill, run its script. Otherwise look: nothing scrolls sideways, stacked cards fill the column, every block shares its edges, the primary action is visible on a phone.
3. Tell the user which widths you checked and what changes at each breakpoint.
