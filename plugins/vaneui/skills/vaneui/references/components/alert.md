---
componentKey: alert
importPath: 'import { Alert } from "@vaneui/ui"'
sourceUrl: https://github.com/vaneui/vaneui/blob/main/src/components/ui/alert/Alert.tsx
since: 1.1.0
---

Alert shows messages such as a save confirmation, a failed payment or an upload error. It renders a full-width `<div>` laid out as a flex row, in the `info` appearance unless another is set. A note that is part of the page from the first render fits a [Card](./card.md), and an error about one input fits the `error` prop of [Field](./field.md). A message the user must answer before continuing belongs in a [Modal](./modal.md).

## Basic usage

Alert is a live region: assistive technology announces its content when it appears, without the user having to find it. Use it for messages that result from something the user just did.

```tsx
<Alert>Scheduled maintenance starts at 02:00 UTC.</Alert>
```

By default it renders `role="alert"`, which interrupts. For a message that can wait for a natural pause, use `polite`, which renders `role="status"`.

```tsx
<Alert polite success>Your changes were saved.</Alert>
```

Render an Alert only when the message appears. An Alert present on first paint is not announced, because a live region announces changes, not initial content.

## Appearances

```tsx
<Col>
  <Alert info>A new version is available.</Alert>
  <Alert success polite>Your changes were saved.</Alert>
  <Alert warning>Your trial ends in three days.</Alert>
  <Alert danger>Payment failed. Update your card to continue.</Alert>
</Col>
```

## Variants

```tsx
<Col>
  <Alert danger>Outline, the default.</Alert>
  <Alert danger filled>Filled, for the loudest messages.</Alert>
</Col>
```

## With a title and actions

Alert is a flex row, so compose whatever the message needs.

```tsx
<Alert warning>
  <Col noGap>
    <Text fontSemibold>Your trial ends in three days</Text>
    <Text sm>Add a payment method to keep your projects running.</Text>
  </Col>
  <Button sm warning filled>Add card</Button>
</Alert>
```

## With an icon

A leading icon spans one text line, so it centres on the first line of the message.

```tsx
<Alert info>
  <Info />
  A new version is available. Reload to update.
</Alert>
```

## Font family

Alert text renders in the sans font (`fontSans`, the default) with body line-height, even when the page uses another font. Pass `fontMono` for a machine-style message.

```tsx
<Alert danger fontMono>Error 503: upstream connect error</Alert>
```

## Shapes

Alert is `rounded` by default. `sharp` suits an alert pinned to the edge of a panel, where a radius would leave a gap against the edge.

```tsx
<Col>
  <Alert>Rounded, the default</Alert>
  <Alert sharp>Sharp</Alert>
  <Alert pill>Pill</Alert>
</Col>
```

## Sizes

```tsx
<Col>
  <Alert xs>Extra small</Alert>
  <Alert sm>Small</Alert>
  <Alert>Medium, the default</Alert>
  <Alert lg>Large</Alert>
  <Alert xl>Extra large</Alert>
</Col>
```

## All props

Boolean props by category. `*` marks a default; pass at most one value per category.

- **Appearance**: `primary`, `accent`, `secondary`, `tertiary`, `success`, `danger`, `warning`, `info`*, `inheritAppearance`
- **Breakpoint**: `desktopStack`, `tabletStack`, `mobileStack`
- **Flex**: `flex1`, `flexAuto`, `flexNone`
- **Font Family**: `fontSans`*, `fontSerif`, `fontMono`, `fontHeading`
- **Margin**: `margin`, `marginX`, `marginY`, `marginT`, `marginB`, `noMargin`
- **Padding**: `padding`*, `paddingX`, `paddingY`, `noPadding`
- **Shape**: `pill`, `sharp`, `rounded`*
- **Shrink**: `noShrink`
- **Size**: `xs`, `sm`, `md`*, `lg`, `xl`
- **Text Align**: `textLeft`, `textCenter`, `textRight`, `textJustify`, `textStart`, `textEnd`
- **Variant**: `filled`, `outline`*, `ghost`
- **Border**: `border`*, `borderT`, `borderB`, `borderL`, `borderR`, `borderX`, `borderY`, `borderStart`, `borderEnd`, `noBorder`
- **Display**: `inline`, `block`, `inlineBlock`, `flex`*, `inlineFlex`, `grid`, `inlineGrid`, `contents`, `table`, `tableCell`, `hidden`
- **Flex Direction**: `row`*, `column`, `rowReverse`, `columnReverse`
- **Gap**: `gap`*, `noGap`
- **Height**: `hFit`, `hFull`, `hAuto`, `hScreen`
- **Hide**: `desktopHide`, `tabletHide`, `mobileHide`
- **Items**: `itemsStart`*, `itemsEnd`, `itemsCenter`, `itemsBaseline`, `itemsStretch`
- **Justify**: `justifyStart`, `justifyEnd`, `justifyCenter`, `justifyBetween`, `justifyAround`, `justifyEvenly`, `justifyStretch`, `justifyBaseline`
- **Overflow**: `overflowAuto`, `overflowHidden`, `overflowClip`, `overflowVisible`, `overflowScroll`, `overflowXAuto`, `overflowYAuto`, `overflowXHidden`, `overflowYHidden`, `overflowXClip`, `overflowYClip`, `overflowXVisible`, `overflowYVisible`, `overflowXScroll`, `overflowYScroll`
- **Position**: `relative`, `absolute`, `fixed`, `sticky`, `static`
- **Responsive Sizing**: `responsiveSizing`*
- **Responsive Width**: `desktopWFull`, `tabletWFull`, `mobileWFull`
- **Ring**: `insetRing`, `noInsetRing`
- **Shadow**: `shadow`, `shadowXs`, `shadowSm`, `shadowMd`, `shadowLg`, `shadowXl`, `noShadow`
- **Show**: `desktopShow`, `tabletShow`, `mobileShow`
- **Transparent**: `transparent`
- **Width**: `wFull`*, `wFit`, `wAuto`, `wScreen`
- **Wrap**: `flexWrap`, `flexNoWrap`, `flexWrapReverse`
