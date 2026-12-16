---
componentKey: section
importPath: 'import { Section } from "@vaneui/ui"'
sourceUrl: https://github.com/vaneui/vaneui/blob/main/src/components/ui/section/Section.tsx
since: 0.9.0
---

Use one Section for each band of a page, such as a hero, a feature list or a footer. A [Container](./container.md) nested inside a Section keeps its content at a readable width. For a bordered panel that sits within the content instead of spanning the page, use [Card](./card.md).

## Basic usage

`md`, `wFull`, `flex`, `column`, `itemsStart`, `gap`, `padding`, `outline`, `sharp`, and `responsiveSizing` are defaults. Padding and gap automatically scale at tablet and mobile breakpoints because `responsiveSizing` is on.

```tsx
<Section border>
  <Title>Welcome Section</Title>
  <Text>Sections provide consistent vertical rhythm and full-width backgrounds.</Text>
</Section>
```

## Sizes

Sizes (`xs`, `sm`, `md` default, `lg`, `xl`) control padding and gap.

```tsx
<Col>
  <Section xs border>
    <Text fontSemibold>Extra Small Section</Text>
    <Text>Tightest padding</Text>
  </Section>
  <Section sm border>
    <Text fontSemibold>Small Section</Text>
    <Text>Compact padding</Text>
  </Section>
  <Section border>
    <Text fontSemibold>Medium Section (default)</Text>
    <Text>Standard padding</Text>
  </Section>
  <Section lg border>
    <Text fontSemibold>Large Section</Text>
    <Text>Generous padding</Text>
  </Section>
  <Section xl border>
    <Text fontSemibold>Extra Large Section</Text>
    <Text>Widest padding</Text>
  </Section>
</Col>
```

## Appearances

Sections support color appearances: `primary`, `secondary`, `success`, `danger`, etc. Use `secondary` filled bands to create visual rhythm between regular sections.

```tsx
<Col>
  <Section secondary filled>
    <Text fontSemibold>Secondary band</Text>
    <Text>Subtle background to break up a long page.</Text>
  </Section>
  <Section primary>
    <Text fontSemibold>Primary Section</Text>
    <Text>Highlighted content area</Text>
  </Section>
  <Section success>
    <Text fontSemibold>Success Section</Text>
    <Text>Positive feedback area</Text>
  </Section>
  <Section danger>
    <Text fontSemibold>Danger Section</Text>
    <Text>Warning or error area</Text>
  </Section>
</Col>
```

## Variants

Use `filled` for solid backgrounds (`outline` is the default), and `shadow` for elevation.

```tsx
<Col>
  <Section filled primary>
    <Title filled primary>Filled Section</Title>
    <Text filled primary>Solid background with primary color</Text>
  </Section>
  <Section secondary border>
    <Title secondary>Outline Section (default)</Title>
    <Text secondary>Border-only styling</Text>
  </Section>
  <Section shadow>
    <Title>Shadow Section</Title>
    <Text>Elevated with drop shadow</Text>
  </Section>
</Col>
```

## Shapes

Section is `sharp` by default, since a full-bleed band should meet the viewport edge without a radius. `rounded` suits a section used as an inset panel.

```tsx
<Col>
  <Section border>Sharp, the default</Section>
  <Section rounded border>Rounded</Section>
  <Section pill border>Pill</Section>
</Col>
```

## Layout

Use `row` for horizontal layout. `gap` is already on by default; pair with `noPadding` only when a wrapper owns spacing.

```tsx
<Col>
  <Section row border flexWrap>
    <Text fontSemibold>Row Layout</Text>
    <Text>Content flows horizontally</Text>
    <Text>With gap between items</Text>
  </Section>
  <Section border>
    <Text fontSemibold>Column Layout (default)</Text>
    <Text>Content flows vertically</Text>
    <Text>With gap between items</Text>
  </Section>
</Col>
```

## Full-height pages with minHDvh

`minHDvh` makes the Section at least as tall as the visible viewport (`min-height: 100dvh`) and lets it grow with its content, for a sign-in or error page that centres its card with `itemsCenter justifyCenter`. `hDvh` makes it exactly that tall, for an app shell whose panes scroll on their own. Both follow a phone's browser bars, where `hScreen` (`100vh`) runs under them. Row, Col, Stack, Card, Container and the Grids take them too (from `@vaneui/ui` 1.12.1).

```tsx
<Section minHDvh itemsCenter justifyCenter>
  <Card>...</Card>
</Section>
```

## Responsive breakpoints

Use `mobileStack` or `tabletStack` to switch from row to column layout on smaller screens.

```tsx
<Section row tabletStack border>
  <Col>
    <Title>Left Content</Title>
    <Text>Switches to stacked layout on tablets and below.</Text>
  </Col>
  <Col>
    <Title>Right Content</Title>
    <Text>Resize your browser to see the responsive behavior.</Text>
  </Col>
</Section>
```

## Responsive sizing

`responsiveSizing` (default) scales padding and gap at tablet and mobile breakpoints using `--py-tablet`, `--gap-mobile`, etc. Pass `responsiveSizing={false}` to lock a single size across all viewports.

```tsx
<Col>
  <Section lg border>
    <Text fontSemibold>responsiveSizing (default)</Text>
    <Text>Padding shrinks at tablet and mobile.</Text>
  </Section>
  <Section lg responsiveSizing={false} border>
    <Text fontSemibold>responsiveSizing=&#123;false&#125;</Text>
    <Text>Padding stays fixed at the lg size on every viewport.</Text>
  </Section>
</Col>
```

## Semantic tag

Section renders as `<div>` by default. Pass `tag="section"` for a semantic `<section>` element, or `tag="header"` / `tag="footer"` / `tag="aside"` for other landmarks.

```tsx
<Col>
  <Section tag="section" border>
    <Title>Semantic section</Title>
    <Text>Renders as &lt;section&gt; in the DOM.</Text>
  </Section>
  <Section tag="header" secondary filled>
    <Title>Page header</Title>
    <Text>Renders as &lt;header&gt;.</Text>
  </Section>
</Col>
```

## Page layout pattern

The canonical full-bleed page band: a Section owns the outer padding and background, with a nested `Container` capping the inner reading width.

```tsx
<Section secondary filled>
  <Container>
    <PageTitle>Getting Started</PageTitle>
    <Text>The Section handles the full-bleed background and outer padding. The Container constrains the inner content to a comfortable reading width.</Text>
  </Container>
</Section>
```

## Shadow when the page scrolls

`scrollShadow` fades a drop shadow in over the first 32px of page scroll, so a sticky Section lifts off the content under it. Give the Section an appearance such as `primary`, so content does not show through. `--scroll-shadow` sets the shadow; at the top of the page the Section keeps its own box-shadow. It uses CSS scroll-driven animations (Chrome 115, Safari 26, Firefox 159); a browser without them draws no scroll shadow. Needs `@vaneui/ui` 1.8.6 or later.

```tsx
<Section sticky primary scrollShadow className="z-10">
  <Text fontSemibold>Sticky band</Text>
</Section>
```

## Numbers and narrow sections

`tabularNums` gives every digit the same width in the text inside the Section (the setting is inherited), and `minW0` lets a Section in a flex row shrink below its content. Both need `@vaneui/ui` 1.9.0 or later.

## Frequently asked questions

### Why doesn't my Section paint a background?

A Section has no appearance by default, so it paints nothing and shows whatever is behind it. Give it one: `<Section primary>` paints the page surface, which a `data-theme="dark"` wrapper needs, and `<Section secondary filled>` paints a tinted band like the ones under [Appearances](#appearances). Add `border` when the band also needs a line around it.

### How do I change a Section's padding with a class?

Pass a class that sets the whole value, such as `py-16`, `px-8` or `p-12`. The theme repeats its padding for tablet and mobile, and a class like these replaces it at every width, phones included. A one-sided class such as `pt-16` wins only on desktop and gives way to the theme's padding below 1024px. A size prop such as `lg` keeps the scaling for smaller screens.

### Should a Section render as a `<section>` element?

Use `tag="section"` when the band has its own heading, and point `aria-labelledby` at that heading's `id`: a `<section>` with an accessible name is exposed as a region landmark, while one without a name is no different from a `<div>`. Bands that only hold layout can stay `<div>`. For the site header and footer outside `<main>`, `tag="header"` and `tag="footer"` give the banner and contentinfo landmarks.

## All props

Boolean props by category. `*` marks a default; pass at most one value per category.

- **Appearance**: `primary`, `accent`, `secondary`, `tertiary`, `success`, `danger`, `warning`, `info`, `inheritAppearance`
- **Breakpoint**: `desktopStack`, `tabletStack`, `mobileStack`
- **Flex**: `flex1`, `flexAuto`, `flexNone`
- **Font Variant Numeric**: `tabularNums`, `proportionalNums`
- **Margin**: `margin`, `marginX`, `marginY`, `marginT`, `marginB`, `noMargin`
- **Min H**: `minHDvh`
- **Min W**: `minW0`
- **Padding**: `padding`*, `paddingX`, `paddingY`, `noPadding`
- **Scroll Shadow**: `scrollShadow`
- **Shape**: `pill`, `sharp`*, `rounded`, `squircle`
- **Shrink**: `noShrink`
- **Size**: `xs`, `sm`, `md`*, `lg`, `xl`
- **Skeleton**: `skeleton`
- **Strong Border**: `strongBorder`
- **Text Align**: `textLeft`, `textCenter`, `textRight`, `textJustify`, `textStart`, `textEnd`
- **Variant**: `filled`, `outline`*, `ghost`
- **Border**: `border`, `borderT`, `borderB`, `borderL`, `borderR`, `borderX`, `borderY`, `borderStart`, `borderEnd`, `noBorder`*
- **Display**: `inline`, `block`, `inlineBlock`, `flex`*, `inlineFlex`, `grid`, `inlineGrid`, `contents`, `table`, `tableCell`, `hidden`
- **Flex Direction**: `row`, `column`*, `rowReverse`, `columnReverse`
- **Gap**: `gap`*, `gapXs`, `gapSm`, `gapMd`, `gapLg`, `gapXl`, `noGap`
- **Height**: `hFit`, `hFull`, `hAuto`, `hScreen`, `hDvh`
- **Hide**: `desktopHide`, `tabletHide`, `mobileHide`
- **Items**: `itemsStart`*, `itemsEnd`, `itemsCenter`, `itemsBaseline`, `itemsStretch`
- **Justify**: `justifyStart`, `justifyEnd`, `justifyCenter`, `justifyBetween`, `justifyAround`, `justifyEvenly`, `justifyStretch`, `justifyBaseline`
- **Overflow**: `overflowAuto`, `overflowHidden`, `overflowClip`, `overflowVisible`, `overflowScroll`, `overflowXAuto`, `overflowYAuto`, `overflowXHidden`, `overflowYHidden`, `overflowXClip`, `overflowYClip`, `overflowXVisible`, `overflowYVisible`, `overflowXScroll`, `overflowYScroll`
- **Pointer Events**: `pointerEventsNone`, `pointerEventsAuto`
- **Position**: `relative`, `absolute`, `fixed`, `sticky`, `static`
- **Responsive Sizing**: `responsiveSizing`*
- **Responsive Width**: `desktopWFull`, `tabletWFull`, `mobileWFull`
- **Ring**: `insetRing`, `noInsetRing`*
- **Shadow**: `shadow`, `shadowXs`, `shadowSm`, `shadowMd`, `shadowLg`, `shadowXl`, `noShadow`*
- **Show**: `desktopShow`, `tabletShow`, `mobileShow`
- **Transparent**: `transparent`
- **Whitespace**: `whitespaceNowrap`, `whitespaceNormal`, `whitespacePre`, `whitespacePreWrap`, `whitespacePreLine`, `whitespaceBreakSpaces`
- **Width**: `wFull`*, `wFit`, `wAuto`, `wScreen`
- **Wrap**: `flexWrap`, `flexNoWrap`, `flexWrapReverse`
