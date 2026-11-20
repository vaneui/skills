---
componentKey: badge
importPath: 'import { Badge } from "@vaneui/ui"'
sourceUrl: https://github.com/vaneui/vaneui/blob/main/src/components/ui/badge/Badge.tsx
since: 0.9.0
---

Badge adds a short label, such as an unread count, "Live" or "Pro", next to a title or inside a [NavLink](./navlink.md). It renders a `<span>` whose text stays on one line, and switches to `<a>` when `href` is set. For a tag or filter token, use a [Chip](./chip.md), and when clicking the label should run an action, use a [Button](./button.md).

## Basic usage

Badge highlights a short piece of information such as a count or status, and each `appearance` prop maps to a semantic color from the active theme. Badge defaults to `sm`, `secondary`, `outline`, `pill`, and `fontSemibold` in normal case. Add `uppercase` for a status-chip look.

```tsx
<Row flexWrap>
  <Badge primary>primary</Badge>
  <Badge accent>accent</Badge>
  <Badge secondary>secondary</Badge>
  <Badge tertiary>tertiary</Badge>
  <Badge success>success</Badge>
  <Badge danger>danger</Badge>
  <Badge warning>warning</Badge>
  <Badge info>info</Badge>
  <Badge inheritAppearance>inheritAppearance</Badge>
</Row>
```

## Sizes

Badges come in five sizes: `xs`, `sm` (default), `md`, `lg`, `xl`. The default has 12px text and is 20px tall. At every size the text is centered by the height of its capital letters. It sits in a `<span class="vane-text-run">`, which [How Button centers its label](./button.md#how-button-centers-its-label) explains.

```tsx
<Row flexWrap>
  <Badge xs>xs</Badge>
  <Badge>sm</Badge>
  <Badge md>md</Badge>
  <Badge lg>lg</Badge>
  <Badge xl>xl</Badge>
</Row>
```

## Variants

Badges can be styled as `filled`, `outline` (default), or `ghost`.

```tsx
<Col>
  <Row flexWrap>
    <Badge filled primary>primary</Badge>
    <Badge filled accent>accent</Badge>
    <Badge filled secondary>secondary</Badge>
  </Row>
  <Row flexWrap>
    <Badge outline primary>primary</Badge>
    <Badge outline accent>accent</Badge>
    <Badge outline secondary>secondary</Badge>
  </Row>
  <Row flexWrap>
    <Badge ghost primary>primary</Badge>
    <Badge ghost accent>accent</Badge>
    <Badge ghost secondary>secondary</Badge>
  </Row>
</Col>
```

## Shapes

Badges support different border radius styles: `rounded`, `pill` (default), and `sharp`.

```tsx
<Row flexWrap>
  <Badge pill>Pro</Badge>
  <Badge sharp>Pro</Badge>
  <Badge rounded>Pro</Badge>
</Row>
```

## Font weights

Badges support different font weights.

```tsx
<Row flexWrap>
  <Badge fontNormal>Premium</Badge>
  <Badge fontMedium>Premium</Badge>
  <Badge fontSemibold>Premium</Badge>
  <Badge fontBold>Premium</Badge>
</Row>
```

## As Link

Pass `href` to render the badge as an `<a>`, useful for clickable status labels. When `href` is set, the badge gains a keyboard focus-visible outline by default (opt out with `noFocusVisible`).

```tsx
<Row flexWrap>
  <Badge href="#">Status</Badge>
  <Badge href="#" success filled>Live</Badge>
  <Badge href="#" warning>Pending</Badge>
</Row>
```

## Status badges in context

Badges work well as status indicators inside cards and other layout components.

```tsx
<Card>
  <Row justifyBetween>
    <Title>Production deploy</Title>
    <Badge success filled>Live</Badge>
  </Row>
  <Text>Build #1284 promoted to production 2 minutes ago.</Text>
</Card>
```

## Customizing

Set app-wide Badge defaults with `ThemeProvider`'s `themeDefaults`:

```tsx
<ThemeProvider themeDefaults={{
  badge: { success: true, uppercase: true },
}}>
  <Badge>Live</Badge>
</ThemeProvider>
```

## All props

Boolean props by category. `*` marks a default; pass at most one value per category.

- **Appearance**: `primary`, `accent`, `secondary`*, `tertiary`, `success`, `danger`, `warning`, `info`, `inheritAppearance`
- **Disabled**: `disabled`
- **Flex**: `flex1`, `flexAuto`, `flexNone`
- **Font Family**: `fontSans`*, `fontSerif`, `fontMono`, `fontHeading`
- **Font Style**: `italic`, `notItalic`
- **Font Weight**: `fontThin`, `fontExtralight`, `fontLight`, `fontNormal`, `fontMedium`, `fontSemibold`*, `fontBold`, `fontExtrabold`, `fontBlack`
- **Inherit Size**: `inheritSize`, `noInheritSize`
- **Padding**: `padding`*, `paddingX`, `paddingY`, `noPadding`
- **Shape**: `pill`*, `sharp`, `rounded`
- **Shrink**: `noShrink`
- **Size**: `xs`, `sm`*, `md`, `lg`, `xl`
- **Text Align**: `textLeft`, `textCenter`, `textRight`, `textJustify`, `textStart`, `textEnd`
- **Text Decoration**: `underline`, `lineThrough`, `noUnderline`, `overline`
- **Text Transform**: `uppercase`, `lowercase`, `capitalize`, `normalCase`
- **Variant**: `filled`, `outline`*, `ghost`
- **Word Break**: `breakNormal`, `breakWords`, `breakAll`, `breakKeep`
- **Border**: `border`, `borderT`, `borderB`, `borderL`, `borderR`, `borderX`, `borderY`, `borderStart`, `borderEnd`, `noBorder`
- **Cursor**: `cursorPointer`, `cursorDefault`, `cursorNotAllowed`, `cursorNone`, `cursorText`, `cursorMove`, `cursorWait`
- **Display**: `inline`, `block`, `inlineBlock`, `flex`, `inlineFlex`*, `grid`, `inlineGrid`, `contents`, `table`, `tableCell`, `hidden`
- **Flex Direction**: `row`, `column`, `rowReverse`, `columnReverse`
- **Focus Visible**: `focusVisible`, `noFocusVisible`
- **Gap**: `gap`*, `noGap`
- **Height**: `hFit`*, `hFull`, `hAuto`, `hScreen`
- **Hide**: `desktopHide`, `tabletHide`, `mobileHide`
- **Items**: `itemsStart`, `itemsEnd`, `itemsCenter`*, `itemsBaseline`, `itemsStretch`
- **Justify**: `justifyStart`, `justifyEnd`, `justifyCenter`, `justifyBetween`, `justifyAround`, `justifyEvenly`, `justifyStretch`, `justifyBaseline`
- **Overflow**: `overflowAuto`, `overflowHidden`, `overflowClip`, `overflowVisible`, `overflowScroll`, `overflowXAuto`, `overflowYAuto`, `overflowXHidden`, `overflowYHidden`, `overflowXClip`, `overflowYClip`, `overflowXVisible`, `overflowYVisible`, `overflowXScroll`, `overflowYScroll`
- **Position**: `relative`, `absolute`, `fixed`, `sticky`, `static`
- **Responsive Sizing**: `responsiveSizing`
- **Responsive Width**: `desktopWFull`, `tabletWFull`, `mobileWFull`
- **Ring**: `insetRing`*, `noInsetRing`
- **Shadow**: `shadow`, `shadowXs`, `shadowSm`, `shadowMd`, `shadowLg`, `shadowXl`, `noShadow`*
- **Show**: `desktopShow`, `tabletShow`, `mobileShow`
- **Transition**: `transition`*, `noTransition`
- **Transparent**: `transparent`
- **Whitespace**: `whitespaceNowrap`*, `whitespaceNormal`, `whitespacePre`, `whitespacePreWrap`, `whitespacePreLine`, `whitespaceBreakSpaces`
- **Width**: `wFull`, `wFit`*, `wAuto`, `wScreen`
- **Wrap**: `flexWrap`, `flexNoWrap`, `flexWrapReverse`
