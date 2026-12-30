---
name: vaneui
description: Build and fix React interfaces with VaneUI (@vaneui/ui), the boolean-prop component library for React and Tailwind CSS v4 (<Button primary lg filled>). Covers setup, layout (Section, Container, Row, Col, Stack, Grid), forms (Field, Input, Select, Checkbox), overlays (Modal, Popup, Menu, Tooltip), ThemeProvider theming and dark mode. Use when a project depends on @vaneui/ui or @vaneui/md, when code imports from them, or when the user asks for UI built with VaneUI.
---

# VaneUI

VaneUI (`@vaneui/ui`) is a React component library styled with Tailwind CSS v4 and CSS variables. Components are configured with **boolean props** grouped into categories, such as `<Button lg danger filled pill>`. The look comes from those props and from `ThemeProvider`, not from `className`.

## Where to look things up

Read only what the task needs:

- **One component's props and defaults**: `references/components/<name>.md` (for example `button.md`, `icon-button.md`, `navlink.md`). The page shows usage, and its last section lists every prop by category, with `*` on the defaults.
- **The `vaneui` MCP server**, when its tools are available: `get_component_props`, `search_docs` and `get_doc` answer the same questions.
- **Patterns and anti-patterns for a whole page**: `references/component-usage.md`. Read it before building a page or refactoring many components.
- **A Tailwind class you want to replace with a prop**: `references/guides/tailwind-to-props.md` (class to prop, by category) or `references/prop-to-tailwind-mapping.md` (prop to class).
- **Guides** in `references/guides/`: `installation.md`, `nextjs.md`, `forms.md`, `theming-overview.md`, `using-theme-provider.md`, `theme-defaults.md`, `extra-classes.md`, `theme-and-override.md`, `dark-mode.md`, `css-variables.md`, `customizing-styles.md`, `variant-inheritance.md`, `common-props.md`, `core-concepts.md`, `usage-basics.md`, `responsive-sections.md`, `light-dark-tailwind-v4.md`, `oklch-color-scales.md`, `color-contrast-light-dark.md`, `markdown-react-components.md`.
- **The rules behind the defaults** (Foundations) in `references/guides/`: `principles.md`, `color.md` (contrast the colors keep), `typography.md`, `spacing-and-layout.md`, `shape.md`, `elevation.md`, `motion.md`, `accessibility.md`, `icons.md`, `chart-colors.md`, `writing-ui-text.md` (sentence case, button verbs, labels, errors, empty states). Every token with its value in light and dark: `design-tokens.md` (by use, with contrast) and `all-tokens.md` (the full list). Each component page also says when to use it over its siblings, what to do and avoid, and how it works with a keyboard and a screen reader.

These references describe the latest stable release. Check the installed version in `node_modules/@vaneui/ui/package.json`. If a prop is missing from the installed type definitions (`node_modules/@vaneui/ui/dist`), that version does not have it.

## Setup: exactly one stylesheet

Pick one option. Never import both, because `@vaneui/ui/css` already contains everything in `@vaneui/ui/vars`.

**With the project's own Tailwind v4 build (recommended).** All four lines, in the main CSS file:

```css
@import "tailwindcss";
@import "@vaneui/ui/tokens";  /* breakpoints: without it, mobileStack, *Hide, *Show do nothing */
@import "@vaneui/ui/vars";
@source "../node_modules/@vaneui/ui";  /* relative to this CSS file */
```

**Without Tailwind:** `import '@vaneui/ui/css';` once, at the app root. This prebuilt file holds only the classes VaneUI's own components use, so arbitrary Tailwind classes in `className` (`max-w-md`, `p-6`, `z-40`) have no effect. Use the `style` prop for those.

Wrap the app in `<ThemeProvider>`. Components ship with `'use client'`, so a Next.js Server Component (such as the root layout) can render them. A `themeOverride` function has to live in a client wrapper.

## How props work

- **One value per category.** If two values of one category are passed (`<Text xs lg>`), a fixed key order decides, not JSX order. Pass one.

  | Category | Values |
  |---|---|
  | size | `xs`, `sm`, `md`, `lg`, `xl` |
  | appearance | `primary`, `accent`, `secondary`, `tertiary`, `success`, `danger`, `warning`, `info`, `inheritAppearance` |
  | variant | `filled`, `outline`, `ghost` |
  | shape | `squircle` (the default of every component that is not a pill), `rounded`, `pill`, `sharp` |

- **Toggles come in pairs:** `gap`/`noGap`, `padding`/`noPadding`, `border`/`noBorder`, `shadow`/`noShadow`, `insetRing`/`noInsetRing`, `margin`/`noMargin`. Turn a default off with its pair (`<Col noGap>`), not with `gap={false}`. Border sides (`borderT`, `borderB`, `borderL`, ...) and margin sides (`marginT`, `marginB`, `marginX`, `marginY`) combine.
- **Prop names mirror Tailwind classes in camelCase**: `itemsCenter`, `justifyBetween`, `fontSemibold`, `textCenter`, `wFull`, `overflowHidden`, `cursorPointer`, `whitespaceNowrap`.
- **Size drives font size, padding, gap and corner radius together** through CSS variables. Never size with `text-*`, `p-*` or `gap-*` classes.
- **Don't pass defaults.** `<Row gap itemsCenter>` and `<Button primary outline sm>` repeat what is already on.

  | Component | Defaults worth knowing |
  |---|---|
  | Button, IconButton | `sm`, `primary`, `outline`, `squircle`, `fontMedium`. A bare `<Button>` is small |
  | Input, Select, Textarea, Field | `sm`, `primary`, `outline`, `wFull`. The same height as a bare `<Button>` |
  | Card | `md`, `primary`, `outline`, `squircle`, `border`, `padding`, `gap`, column |
  | Row | horizontal, `itemsCenter`, `gap`, `noPadding` |
  | Col | vertical, `gap`, `noPadding` |
  | Stack | vertical, `gap`, `padding`, `flexWrap` |
  | Section | `wFull`, vertical, `itemsStart`, `padding`, responsive sizing |
  | Container | `wFull`, vertical, `itemsCenter`, `noPadding` |
  | Badge, Table | `sm`. Badge is also `secondary`, `pill`, `fontMedium`; Table is `primary` |
  | Alert | `primary`: light gray with a border. A status appearance (`danger`, ...) tints it and colors its border, its leading icon and its title, or the text of a plain message |
  | Chip | `secondary`, `squircle`, `fontMedium`. As tall as a `Badge` of its size |
  | Link | link color, `underline` |
  | Text, Title, SectionTitle, PageTitle | `inheritAppearance`: they take the parent's color. At `md` they are app-screen sizes: `PageTitle` 30px, `SectionTitle` 20px, `Title` 18px. They, `NavLink`, `MenuItem` and table cells align to `textStart`, which flips under `dir="rtl"`; `textLeft` is a physical side |
  | Checkbox, Radio, Switch | `filled`, `accent` (the accent color when checked) |
  | Tooltip | `filled` |
  | NavLink, MenuItem, MenuLabel, Label, Tooltip, Breadcrumb, SegmentedControl | `sm` |

- **Every component** takes `className` (merged last, so it wins), `ref` and `as` (`<Stack as="nav">`, `<Button as={Link}>`), except `PopupTrigger`, which renders only its child, and `ModalCloseButton`, which has no `as`. Boolean props never reach the DOM. Any other HTML attribute (`onClick`, `type`, `name`, `aria-*`) passes through.
- **Old prop names** still work but are deprecated, so write the new one: `tag` is now `as`, `startSection` / `endSection` are `prefix` / `suffix`, `popup` on `PopupTrigger` is `content`, `desktopHide` / `Show` / `Stack` / `WFull` are `laptop*`, `flexNoWrap` is `flexNowrap`, `radiogroup` is `radioGroup`. When the installed version has no `DeprecatedKeys` export, it knows the old names only.
- **`href` renders an `<a>` only on** `Button`, `IconButton`, `NavLink`, `MenuItem`, `Badge`, `Chip`, `Code`, `Card`, `Row`, `Col`, `Stack`, `Text`, `Title`, `SectionTitle`, `PageTitle` and `BreadcrumbItem`; `Link` is always an `<a>`. Every other component keeps its own element, so `<Section href>` or `<Alert href>` is a `<div href>` that goes nowhere: put a `Link` or a `Button href` inside it instead.

## Choosing components

| Need | Use |
|---|---|
| Action | `Button` (`href` makes it a link) |
| Icon-only action | `IconButton` with an `aria-label` |
| Sidebar, header or tab navigation | `NavLink` (`active` sets `aria-current="page"`). Add `wFit` in a horizontal row. `indicatorStart` / `indicatorBottom` mark the current link (a straight bar inside a rounded link, a rail on the edge of a `sharp` one). `glide` on the `Row` / `Col` around them slides one pill between the links |
| Link inside text | `Link` (`external` adds `target` and `rel`) |
| Bordered content block | `Card` with `CardHeader`, `CardBody`, `CardFooter`. `href` makes the whole card a link |
| Page section, page width | `Section` > `Container` |
| Horizontal / vertical layout | `Row` / `Col` (no padding) or `Stack` (padded). `divided` draws 1px lines between the children instead of the gap; `minW0` lets a flex child with long text shrink |
| Equal columns | `Grid2` to `Grid6` (`divided` draws 1px lines instead of the gap) |
| Headings, body text | `PageTitle` (h1), `SectionTitle` (h2), `Title` (h3), `Text` (p). For a marketing hero use `PageTitle lg` or `xl` (48 or 60px) and `SectionTitle lg` or `xl` (30 or 36px) |
| Lead paragraph, small label, caption, KPI figure | A text role on `Text`: `lead` (`lg secondary`), `label` (`sm fontMedium`), `caption` (`xs secondary`), `metric` (`xl fontSemibold tabularNums`). One role per `Text`; a prop of the same kind next to it wins (`<Text caption danger>`) |
| Status label / tag | `Badge` / `Chip` (`<Badge success dot>` adds a status dot) |
| Person or team picture | `Avatar` (`src`, else the initials of `name`); `AvatarGroup` overlaps several, `max` adds a "+N" |
| Page trail | `Breadcrumb` + `BreadcrumbItem`. The last item is the current page |
| Expandable sections (FAQ, settings groups) | `Accordion` + `AccordionItem` (`title`; one item open at a time unless `multiple`). Keep buttons out of the `title` |
| Inline code, shortcut, highlight | `Code` (wraps with the sentence around it; `whitespaceNowrap` keeps a short snippet on one line), `Kbd`, `Mark` |
| Form field with label, help and error | `Field` around a control, or `<Field type="email" label="Email" />` |
| Controls | `Input`, `Textarea`, `Select`, `Checkbox`, `Radio` + `RadioGroup`, `Switch` |
| One choice out of a few (a filter, a view switch) | `SegmentedControl` + `SegmentedControlItem`, with an `aria-label`. `value` / `defaultValue` / `onChange` as on `RadioGroup`. In a narrow container the segments shrink and a long label ends in an ellipsis, so keep the labels short |
| Message | `Alert` (`role="alert"`, read out at once). A notice that is there when the page loads takes `polite` (`role="status"`) |
| Numbers in columns, KPI figures, counters | `tabularNums` (digits of one width, inherited): set it once on the `Table`, `Card`, `Grid` or `Row` around the figures |
| Busy / progress | `Spinner` (give it an `aria-label`) / `Progress` (`value`, `max`, `aria-label`; `indeterminate` for unknown length) |
| Loading placeholder | `skeleton` on a component or a container: text turns into bars and controls into shapes in the same layout. `Skeleton` for an area with no component (a chart) |
| Dialog | `Modal` with `ModalHeader`, `ModalBody`, `ModalFooter`, `ModalCloseButton` (it takes the size one below the Modal's; don't size it) |
| Dropdown menu | `Menu` with `trigger`, `MenuItem`, `MenuLabel`, `Divider` between groups. The trigger is a `Button` or `IconButton` (an `Avatar` or `Badge` goes inside one: as the trigger itself it gets no `aria-expanded` and a keyboard cannot reach it). In a navigation menu, `aria-current="page"` on a `MenuItem` marks the current page like an active `NavLink` |
| Floating panel | `PopupTrigger` (placement in `popupProps`) or `Popup` with `anchorRef`. An `Input` trigger (suggestions on focus) gets `aria-controls` only; `role="combobox"` on it adds `aria-expanded` |
| Hover hint | `Tooltip`; around a `Menu` or `PopupTrigger` it moves onto their trigger |
| Table | `Table` with `Thead`, `Tbody`, `Tr`, `Th`, `Td`. An appearance on `Table` reaches its rows. Cells sit at the top: `alignMiddle` on the `Table` centers them all |
| List | `List` + `ListItem` (`listDecimal` for `<ol>`) |
| Separator, image | `Divider`, `Img` |

## Layout rules

- Structure a page as `Section` > `Container` > `Row` / `Col` / `Stack` > content.
- Inside a `Card`, use `Col` rather than `Stack`: the Card already pads, and a Stack would add a second inset. A Card whose direct children are `CardHeader` / `CardBody` / `CardFooter` drops its own padding.
- `Container` and `Section` align children to the cross axis, so a child shrinks to its content. Add `itemsStretch` on the parent or `wFull` on the child to fill the width.
- **Responsive is desktop-first.** Base styles are for desktop. `mobileStack` / `tabletStack` / `laptopStack` turn a `Row` into a column below 768 / 1024 / 1280px (no effect on components that are already columns). A stacked Row keeps `itemsCenter`, so add `itemsStretch` for full-width children. `mobileHide`, `tabletHide`, `laptopHide` hide below the width; `mobileShow`, `tabletShow`, `laptopShow` show only below it; `mobileWFull` and friends make a component full width below it.
- Padded surfaces (`Section`, `Card`, `Stack`, `Container`, `Modal`, `Popup`, `Alert`, the rows of an `Accordion`) shrink their padding on tablet and mobile on their own. A Card and a Modal pad 24px at `md` on a desktop, a Popup and an Alert 16px, and every surface has 12px corners at `md`.
- Text and headings have no margin by default. Add `marginT` / `marginB` / `marginY` for prose rhythm.

## Forms

- Prefer `Field`: it generates the id, points the label at the control, links help and error text with `aria-describedby`, and marks the control invalid when `error` is set. An empty string for `error` means no error.
- A `Field` renders a control only when it gets one: a `type` (`<Field type="text" label="Name" />`, `type="email"`, `type="password"`), a control boolean (`textarea`, `select`, `checkbox`, `switch`, `radioGroup`), or a control as its child (`<Field label="Name"><Input /></Field>`). `<Field label="Name" name="name" />` renders only the label.
- A control VaneUI does not ship (a date picker, a masked input) gets the Field's id and ARIA wiring by spreading `useFieldControlProps(props)`.
- `Button` sets no `type`, so inside a `<form>` every button submits. Pass `type="button"` on every button that does not submit and `type="submit"` on the one that does.
- `Label` stacks the label above the field. Use `<Label row>` for an inline control such as a Checkbox.
- `Button`, `Input`, `Select` and `Textarea` all default to `sm`, so they line up with no size prop. When you change one, give the others the same size (`<Button md>` next to `<Input md>`).
- Mark an invalid control with `invalid` (`<Input invalid />`).
- `prefix` / `suffix` put an icon, some text, a unit or a button inside an `Input` (`Select` takes `prefix`), and the field keeps room for them. `<Textarea autosize>` grows with its text.
- In a `Row` of Fields where only some have help or error text, use `<Row itemsStart>`.

## Theming

- `ThemeProvider themeDefaults` changes defaults for every instance. Components with parts use the nested form: `{ button: { main: { filled: true } } }`, `{ card: { main: { shadow: true } } }`. Components without parts use the flat form: `{ badge: { success: true } }`. `IconButton` has its own `iconButton` node, so set both when they should match. A path that matches no theme node does nothing.
- `extraClasses` adds classes per prop: `{ button: { main: { primary: 'my-class' } } }`.
- Nested providers merge by default. `mergeStrategy="replace"` starts from the built-in theme.
- **Dark mode:** `<html data-theme="system">` follows the operating system's light or dark preference, with no script and no flash on load; use `"dark"` and `"light"` for a toggle that overrides it. `<html data-theme="dark">` themes the whole page, including portaled Modal, Popup and Overlay. Set it in the server-rendered markup or in an inline `<head>` script to avoid a light flash. A `data-theme="dark"` wrapper themes only its subtree and needs a surface such as a `Card` or `<Section primary>`. A Modal, Popup, Menu or Tooltip opened inside such a wrapper takes its `data-theme`, direction, seed colors and corner scales, but other tokens you set on a wrapper (a `--color-*` under your own class) do not reach a portaled overlay: declare them on a `data-theme` selector or on `:root`.
- **On a fill** (a filled `Card`, `Section` or `Alert`), what paints no surface of its own (`Text`, the titles, `Link`, `Label`) and every `ghost` component take the fill's text color, and ghost ones its hover and pressed colors too, so their appearance does not show there: `<Button ghost danger>` looks like `<Button ghost>`. For a colored action on a fill, use an outline or filled `Button`, which keeps its colors. A `filled` `Text`, title or `Blockquote` paints its own fill and keeps its colors, on the page and on a fill.
- **Corner radius:** set `--br-scale` in CSS (1 by default) to make every corner in the library sharper or rounder (0 is square). `pill` and `sharp` keep their shape. Squircle corners are `--squircle-scale` (2.4) times the `rounded` radius where the browser supports `corner-shape`, else plain round. Don't add `rounded-*` classes.
- **Tokens for your own elements:** read the colors the components paint by role, not by appearance: `--color-surface`, `--color-surface-raised`, `--color-surface-overlay`, `--color-ink`, `--color-ink-secondary`, `--color-ink-tertiary`, `--color-line`, `--color-line-strong`, `--color-selected`, `--color-on-selected`, and `--color-chart-1` to `8`; in a Tailwind build also as utilities (`bg-surface-raised`, `text-ink-secondary`, `border-line`). The shadows are `--shadow-raised`, `--shadow-overlay`, `--shadow-dialog`, and motion `--transition-duration-fast` / `-slow` and `--transition-timing-enter` / `-exit`. They follow the scheme around them, but no component reads them, so setting one restyles nothing of VaneUI's. `@vaneui/ui/tokens.json` holds the same tokens in the DTCG format for design tools.
- **Brand colors:** re-declare `--color-*` tokens in CSS (see `references/guides/css-variables.md` and `dark-mode.md`), never hard-coded color classes.

## className is the last resort

Use `className` only for what props do not cover: an exact width or height (`w-64`, `min-h-screen`), z-index, custom positioning, an inline-side margin. A responsive component repeats its padding, gap and font size per breakpoint, so override the whole value (`py-8`, not `pt-8`) when you must.

```tsx
// Wrong: Tailwind classes doing what props do
<Row className="flex items-center gap-4">
<Button className="bg-red-500 text-white rounded-full font-bold">
<Link href="/docs"><Button>Docs</Button></Link>
<Card onClick={() => router.push('/page')}>

// Right
<Row>
<Button danger filled pill fontBold>
<Button href="/docs" as={Link}>Docs</Button>
<Card href="/page">
```

Other mistakes to avoid: `Button` for sidebar items (use `NavLink`), `Text as="a"` (use `Link`), `div` wrappers with flex classes (use `Row` / `Col` / `Stack`), and `<Stack mobileStack>` (already a column).

## Before you finish

1. No Tailwind class that a prop covers (check `references/prop-to-tailwind-mapping.md`).
2. No prop that repeats a default, and at most one value per category.
3. Every button inside a `<form>` has a `type`. Every icon-only control has an `aria-label`.
4. The stylesheet setup has exactly one of the two options.
5. Run the project's type check and lint, and report their results.
