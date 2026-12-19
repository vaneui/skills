---
componentKey: pageTitle
importPath: 'import { PageTitle } from "@vaneui/ui"'
sourceUrl: https://github.com/vaneui/vaneui/blob/main/src/components/ui/typography/pageTitle/PageTitle.tsx
since: 0.9.0
---

PageTitle is the heading that names the whole screen, such as an article title, a dashboard name or a hero headline. Long titles wrap into lines of similar length (`text-wrap: balance`), and the font size steps down at tablet and mobile widths. Headings below it belong in [SectionTitle](./section-title.md), which renders `<h2>`, and [Title](./title.md), which renders `<h3>`.

## Basic usage

PageTitle renders a large `<h1>` heading for page titles. It defaults to `fontSemibold` weight, `fontHeading` font family, `trackingTight` letter spacing, and `inheritAppearance` appearance.

```tsx
<PageTitle>Welcome to VaneUI</PageTitle>
```

## Sizes

Page titles come in five sizes: `xs`, `sm`, `md` (default), `lg`, `xl`. On desktop they run 20, 24, 30, 48 and 60px, so `md` is a 30px page heading and `lg` and `xl` are hero sizes.

```tsx
<Col>
  <PageTitle xs>Extra Small Page Title</PageTitle>
  <PageTitle sm>Small Page Title</PageTitle>
  <PageTitle>Medium Page Title (default)</PageTitle>
  <PageTitle lg>Large Page Title</PageTitle>
  <PageTitle xl>Extra Large Page Title</PageTitle>
</Col>
```

## Appearances

By default, PageTitle uses the `inheritAppearance` appearance: it inherits color from its parent. Use explicit appearances like `primary`, `secondary`, `success`, `warning`, `danger`, `info` to override.

```tsx
<Col>
  <PageTitle primary>Primary Page Title</PageTitle>
  <PageTitle secondary>Secondary Page Title</PageTitle>
  <PageTitle success>Success Page Title</PageTitle>
  <PageTitle warning>Warning Page Title</PageTitle>
  <PageTitle danger>Danger Page Title</PageTitle>
  <PageTitle info>Info Page Title</PageTitle>
</Col>
```

## Variants

Headings never paint a background, so the variant only picks which colour of the appearance the heading is painted in. `outline`, the default, uses the appearance's own colour. `filled` uses the "on this fill" colour, for a heading sitting on a filled surface of the same appearance. From `@vaneui/ui` 1.14.0, inside a filled Card, Section or Alert an outline heading takes the fill's text colour, so it reads there with no extra prop.

```tsx
<Col>
  <PageTitle info>outline info, on the page surface</PageTitle>
  <PageTitle danger>outline danger, on the page surface</PageTitle>
  <Card info filled>
    <PageTitle info filled>filled info, on a matching filled Card</PageTitle>
  </Card>
  <Card danger filled>
    <PageTitle danger filled>filled danger, on a matching filled Card</PageTitle>
  </Card>
</Col>
```

## PageTitle vs SectionTitle vs Title

Three heading components for a clean semantic hierarchy. Use them together so the document outline matches the visual hierarchy.

```tsx
<Col>
  <PageTitle>Page Heading (h1)</PageTitle>
  <SectionTitle>Section Heading (h2)</SectionTitle>
  <Title>Subsection Heading (h3)</Title>
</Col>
```

## Font weights

PageTitle is `fontSemibold` by default. Override with any weight prop: `fontThin`, `fontExtralight`, `fontLight`, `fontNormal`, `fontMedium`, `fontSemibold`, `fontBold`, `fontExtrabold`, `fontBlack`.

```tsx
<Col>
  <PageTitle fontLight>Light Page Title</PageTitle>
  <PageTitle fontNormal>Normal Page Title</PageTitle>
  <PageTitle fontMedium>Medium Page Title</PageTitle>
  <PageTitle>Semibold Page Title (default)</PageTitle>
  <PageTitle fontBold>Bold Page Title</PageTitle>
  <PageTitle fontBlack>Black Page Title</PageTitle>
</Col>
```

## Font families

Switch between `fontSans`, `fontSerif`, and `fontMono` font families.

```tsx
<Col>
  <PageTitle fontSans>Sans-serif Page Title</PageTitle>
  <PageTitle fontSerif>Serif Page Title</PageTitle>
  <PageTitle fontMono>Monospace Page Title</PageTitle>
</Col>
```

## Italic

Use the `italic` prop for italic emphasis.

```tsx
<PageTitle italic>Italic Page Title</PageTitle>
```

## Text alignment

PageTitle is left-aligned by default. Use `textCenter`, `textRight`, or `textJustify` to change alignment.

```tsx
<Card>
  <PageTitle wFull>Left Aligned (default)</PageTitle>
  <PageTitle wFull textCenter>Center Aligned</PageTitle>
  <PageTitle wFull textRight>Right Aligned</PageTitle>
</Card>
```

## Custom HTML tag

Override the rendered tag with the `tag` prop when the visual style of PageTitle is wanted but a different semantic level is required.

```tsx
<Col>
  <PageTitle>Rendered as h1 (default)</PageTitle>
  <PageTitle tag="h2">Rendered as h2</PageTitle>
  <PageTitle tag="h3">Rendered as h3</PageTitle>
  <PageTitle tag="div">Rendered as div</PageTitle>
</Col>
```

## PageTitle in context

Page titles work well as the main heading of a page, paired with a subtitle.

```tsx
<Card>
  <PageTitle primary>Product Documentation</PageTitle>
  <Text secondary>Learn how to use VaneUI components in your projects.</Text>
  <Text>Get started with our comprehensive guides and examples.</Text>
</Card>
```

## Page header pattern

Combine PageTitle with Text and Divider for a complete page header.

```tsx
<Col>
  <PageTitle xl>Dashboard</PageTitle>
  <Text lg secondary>Welcome back. Here is an overview of your projects.</Text>
  <Divider />
  <Text>Content goes here...</Text>
</Col>
```

## Hero page header

Combine an `xl` PageTitle with a large subtitle and a call to action for a marketing-style hero.

```tsx
<Stack itemsCenter>
  <PageTitle xl textCenter>Build Faster with VaneUI</PageTitle>
  <Text lg secondary textCenter>A boolean-props React component library powered by Tailwind CSS v4.</Text>
  <Row flexWrap justifyCenter>
    <Button filled>Get Started</Button>
    <Button>View on GitHub</Button>
  </Row>
</Stack>
```

## Frequently asked questions

### Can a page have more than one PageTitle?

Use one. PageTitle renders an `<h1>`, and a page reads best with a single top-level heading that names it, which screen reader users often jump to first. For a large heading further down, use a SectionTitle with a size prop such as `xl`, or `<PageTitle tag="h2">`, which keeps the look and renders an `<h2>`.

### Does PageTitle set the title in the browser tab?

No. PageTitle renders an `<h1>` in the page, and the document `<title>` comes from your framework, such as the `metadata` export of a Next.js page or layout. Set both, and keep their wording close: the tab title can add the site name, while the PageTitle names the page itself.

### How do I keep a PageTitle the same size on a phone?

Pass `responsiveSizing={false}`. `responsiveSizing` is on by default for the headings, so a PageTitle steps its font size down below 1024px and again below 768px. Turned off, it keeps the size of its size prop at every width, so pick a size whose longest title still fits a narrow screen in a few lines.

## All props

Boolean props by category. `*` marks a default; pass at most one value per category.

- **Appearance**: `primary`, `accent`, `secondary`, `tertiary`, `success`, `danger`, `warning`, `info`, `inheritAppearance`*
- **Flex**: `flex1`, `flexAuto`, `flexNone`
- **Font Family**: `fontSans`, `fontSerif`, `fontMono`, `fontHeading`*
- **Font Style**: `italic`, `notItalic`
- **Font Variant Numeric**: `tabularNums`, `proportionalNums`
- **Font Weight**: `fontThin`, `fontExtralight`, `fontLight`, `fontNormal`, `fontMedium`, `fontSemibold`*, `fontBold`, `fontExtrabold`, `fontBlack`
- **Inherit Color**: `inheritColor`, `noInheritColor`
- **Inherit Size**: `inheritSize`, `noInheritSize`
- **Letter Spacing**: `trackingTighter`, `trackingTight`*, `trackingNormal`, `trackingWide`, `trackingWider`, `trackingWidest`
- **Margin**: `margin`, `marginX`, `marginY`, `marginT`, `marginB`, `noMargin`
- **Shrink**: `noShrink`
- **Size**: `xs`, `sm`, `md`*, `lg`, `xl`
- **Skeleton**: `skeleton`
- **Sr Only**: `srOnly`
- **Text Align**: `textLeft`, `textCenter`, `textRight`, `textJustify`, `textStart`*, `textEnd`
- **Text Decoration**: `underline`, `lineThrough`, `noUnderline`, `overline`
- **Text Transform**: `uppercase`, `lowercase`, `capitalize`, `normalCase`
- **Text Wrap**: `textBalance`, `textPretty`
- **Truncate**: `truncate`, `lineClamp2`, `lineClamp3`, `lineClamp4`, `lineClamp5`, `noTruncate`
- **Variant**: `filled`, `outline`*, `ghost`
- **Word Break**: `breakNormal`, `breakWords`, `breakAll`, `breakKeep`
- **Cursor**: `cursorPointer`, `cursorDefault`, `cursorNotAllowed`, `cursorNone`, `cursorText`, `cursorMove`, `cursorWait`
- **Display**: `inline`, `block`, `inlineBlock`, `flex`, `inlineFlex`, `grid`, `inlineGrid`, `contents`, `table`, `tableCell`, `hidden`
- **Height**: `hFit`, `hFull`, `hAuto`, `hScreen`, `hDvh`
- **Hide**: `desktopHide`, `tabletHide`, `mobileHide`
- **Items**: `itemsStart`, `itemsEnd`, `itemsCenter`, `itemsBaseline`, `itemsStretch`
- **Justify**: `justifyStart`, `justifyEnd`, `justifyCenter`, `justifyBetween`, `justifyAround`, `justifyEvenly`, `justifyStretch`, `justifyBaseline`
- **Overflow**: `overflowAuto`, `overflowHidden`, `overflowClip`, `overflowVisible`, `overflowScroll`, `overflowXAuto`, `overflowYAuto`, `overflowXHidden`, `overflowYHidden`, `overflowXClip`, `overflowYClip`, `overflowXVisible`, `overflowYVisible`, `overflowXScroll`, `overflowYScroll`
- **Position**: `relative`, `absolute`, `fixed`, `sticky`, `static`
- **Responsive Sizing**: `responsiveSizing`*
- **Responsive Width**: `desktopWFull`, `tabletWFull`, `mobileWFull`
- **Show**: `desktopShow`, `tabletShow`, `mobileShow`
- **Whitespace**: `whitespaceNowrap`, `whitespaceNormal`, `whitespacePre`, `whitespacePreWrap`, `whitespacePreLine`, `whitespaceBreakSpaces`
- **Width**: `wFull`, `wFit`*, `wAuto`, `wScreen`
