---
componentKey: link
importPath: 'import { Link } from "@vaneui/ui"'
sourceUrl: https://github.com/vaneui/vaneui/blob/main/src/components/ui/typography/link/Link.tsx
since: 0.9.0
---

Use Link for inline links in running text, footers and help copy. When it opens a new tab through `external` or `target="_blank"`, it appends a visually hidden "(opens in new window)" note for screen readers, unless an `aria-label` is set. For navigation in a sidebar or header, use [NavLink](./navlink.md); for a call to action styled as a button, use [Button](./button.md), which also renders `<a>` when given `href`.

## Basic usage

Link renders a styled anchor element for navigation. Unlike other typography components which default to `inheritAppearance`, Link renders its blue link color by default (no explicit appearance) with `underline` (a 1px line 0.2em below the text, at 45% opacity until hover), and ships with `focusVisible` on for a keyboard focus outline.

```tsx
<Link href="#">Click here to learn more</Link>
```

## Appearances

Links render their blue link color by default. Set an explicit appearance to override: `primary`, `accent`, `secondary`, `tertiary`, `success`, `danger`, `warning`, `info`.

```tsx
<Row flexWrap>
  <Link primary href="#">Primary</Link>
  <Link accent href="#">Accent</Link>
  <Link secondary href="#">Secondary</Link>
  <Link success href="#">Success</Link>
  <Link danger href="#">Danger</Link>
  <Link warning href="#">Warning</Link>
  <Link info href="#">Info</Link>
</Row>
```

## Variants

Link renders its own link colour rather than an appearance by default. Like all typography, Link is background-less: `filled` paints no surface behind it, and with an explicit appearance the text colour matches `outline`.

```tsx
<Row flexWrap>
  <Link href="#">outline, the default</Link>
  <Link filled info href="#">filled info</Link>
  <Link filled success href="#">filled success</Link>
</Row>
```

## Size inherits from context

Link defaults to `inheritSize: true` so a link inside a heading renders at the heading's font-size automatically. No `size` prop needed. The link keeps its own blue colour.

```tsx
<Col>
  <Text>Body text with a <Link href="#">link inline</Link>.</Text>
  <Title>Subheading with a <Link href="#">link</Link> inside.</Title>
  <SectionTitle>Section heading with a <Link href="#">link</Link>.</SectionTitle>
  <PageTitle>Page title <Link href="#">link</Link></PageTitle>
</Col>
```

## Fixed size with noInheritSize

Pass `noInheritSize` to render the Link at its own size instead of the parent's, useful when a link inside a heading should stay at body-text size.

```tsx
<Title>
  Subheading with <Link href="#" noInheritSize>a fixed-size link</Link> mid-sentence.
</Title>
```

## Explicit sizes

An explicit size, `xs`, `sm`, `md` (default), `lg` or `xl`, renders the Link at that size instead of the parent's. Pass `inheritSize` alongside it to keep following the parent.

```tsx
<Col>
  <Link href="#" xs>Extra small link</Link>
  <Link href="#" sm>Small link</Link>
  <Link href="#" md>Medium link</Link>
  <Link href="#" lg>Large link</Link>
  <Link href="#" xl>Extra large link</Link>
</Col>
```

## Styling

Use `fontBold`, `fontSemibold`, or `italic` for emphasis, or `noUnderline` to remove the default underline.

```tsx
<Col>
  <Link fontBold href="#">Bold link</Link>
  <Link fontSemibold href="#">Semibold link</Link>
  <Link italic href="#">Italic link</Link>
  <Link noUnderline href="#">Link without underline</Link>
</Col>
```

## Hover state

Links keep an underline at rest. With `noUnderline`, the underline appears on hover for affordance. Links also render a keyboard focus-visible outline by default for keyboard users (opt out with `noFocusVisible`).

```tsx
<Col>
  <Link href="#">Underlined at rest, stays underlined on hover</Link>
  <Link noUnderline href="#">No underline at rest, hover to reveal it</Link>
</Col>
```

## External links

Pass the `external` prop and Link auto-applies `target="_blank"` and `rel="noopener noreferrer"` for safe cross-origin navigation.

```tsx
<Link href="https://github.com/vaneui/vaneui" external>VaneUI on GitHub</Link>
```

## Manual target="_blank"

Setting `target="_blank"` directly also auto-applies `rel="noopener noreferrer"`. No need to spell it out.

```tsx
<Link href="https://github.com/vaneui/vaneui" target="_blank">Open in a new tab</Link>
```

## Inline in Text

Links integrate naturally with surrounding prose. Drop them inline inside `Text` and they inherit the parent size.

```tsx
<Text>
  Check out our <Link href="#">documentation</Link> to learn more about the features.
  You can also visit the <Link href="#">GitHub repository</Link> for source code.
</Text>
```

Link is inline, so `marginT`, `marginB`, and `marginY` have no visual effect. Use `marginX` for inline-side spacing, or `className` for an exact value.

## Inherits parent Text size

Links inside body text inherit the surrounding `Text` size. Set the size on the parent and the Link follows along.

```tsx
<Col>
  <Text sm>Read the <Link href="#">terms and conditions</Link> before proceeding.</Text>
  <Text>Visit our <Link href="#">help center</Link> for more information.</Text>
  <Text lg>Check out the <Link href="#">getting started guide</Link> to begin.</Text>
</Col>
```

## With icons

Combine links with icons using Row for visual navigation cues.

```tsx
<Col>
  <Row>
    <ExternalLink size={14} />
    <Link href="#">Open in new window</Link>
  </Row>
  <Row>
    <FileText size={14} />
    <Link href="#">View documentation</Link>
  </Row>
  <Row>
    <GitHub size={14} />
    <Link href="#">Source on GitHub</Link>
  </Row>
</Col>
```

## Next.js Link integration

Use the `tag` prop to render the VaneUI Link as a Next.js `Link` for client-side navigation. Alias the Next.js import so it doesn't shadow `Link` from `@vaneui/ui`.

```tsx
import NextLink from 'next/link';
import { Link } from '@vaneui/ui';

<Link href="/docs" tag={NextLink}>Documentation</Link>
```

## Customizing

Set app-wide Link defaults with `ThemeProvider`'s `themeDefaults`:

```tsx
<ThemeProvider themeDefaults={{
  link: { info: true, noUnderline: true },
}}>
  <Link href="/docs">Read more</Link>
</ThemeProvider>
```

## Frequently asked questions

### How do I change the link color across the site?

Re-declare the `--color-text-link` token, which every Link without an appearance reads. For a site with dark mode, set it as a `light-dark()` pair on the `data-theme` elements and the light value on `:root`, as described under [Changing a color in both schemes](../guides/dark-mode.md#changing-a-color-in-both-schemes). To give every link an appearance color instead, use `themeDefaults={{ link: { info: true } }}`, as under [Customizing](#customizing).

### How do I disable a Link?

Pass `disabled`. An `<a>` has no native disabled state, so Link removes the `href`, blocks clicks and `Enter`, and sets `aria-disabled="true"`. The link stays focusable, so a screen reader user still finds it and hears that it is unavailable. Say near the link why it is disabled, since a disabled link gives no reason of its own.

### Why is my Link in a different font from the text around it?

Link is `fontSans` by default, so inside a `Text` with `fontSerif` or `fontMono`, or a heading whose `--font-heading` names another font, it switches to the sans font. Give the Link the same font prop as its parent, such as `fontMono` or `fontHeading`, or set that font on the `link` node in `themeDefaults` to change every Link.

## All props

Boolean props by category. `*` marks a default; pass at most one value per category.

- **Appearance**: `primary`, `accent`, `secondary`, `tertiary`, `success`, `danger`, `warning`, `info`, `inheritAppearance`
- **Disabled**: `disabled`
- **Flex**: `flex1`, `flexAuto`, `flexNone`
- **Font Family**: `fontSans`*, `fontSerif`, `fontMono`, `fontHeading`
- **Font Style**: `italic`, `notItalic`
- **Font Variant Numeric**: `tabularNums`, `proportionalNums`
- **Font Weight**: `fontThin`, `fontExtralight`, `fontLight`, `fontNormal`, `fontMedium`, `fontSemibold`, `fontBold`, `fontExtrabold`, `fontBlack`
- **Inherit Color**: `inheritColor`, `noInheritColor`
- **Inherit Size**: `inheritSize`*, `noInheritSize`
- **Letter Spacing**: `trackingTighter`, `trackingTight`, `trackingNormal`, `trackingWide`, `trackingWider`, `trackingWidest`
- **Margin**: `margin`, `marginX`, `marginY`, `marginT`, `marginB`, `noMargin`
- **Shrink**: `noShrink`
- **Size**: `xs`, `sm`, `md`*, `lg`, `xl`
- **Skeleton**: `skeleton`
- **Sr Only**: `srOnly`
- **Text Align**: `textLeft`, `textCenter`, `textRight`, `textJustify`, `textStart`, `textEnd`
- **Text Decoration**: `underline`*, `lineThrough`, `noUnderline`, `overline`
- **Text Transform**: `uppercase`, `lowercase`, `capitalize`, `normalCase`
- **Text Wrap**: `textBalance`, `textPretty`
- **Truncate**: `truncate`, `lineClamp2`, `lineClamp3`, `lineClamp4`, `lineClamp5`, `noTruncate`
- **Variant**: `filled`, `outline`, `ghost`
- **Word Break**: `breakNormal`, `breakWords`, `breakAll`, `breakKeep`
- **Cursor**: `cursorPointer`*, `cursorDefault`, `cursorNotAllowed`, `cursorNone`, `cursorText`, `cursorMove`, `cursorWait`
- **Display**: `inline`, `block`, `inlineBlock`, `flex`, `inlineFlex`, `grid`, `inlineGrid`, `contents`, `table`, `tableCell`, `hidden`
- **Focus Visible**: `focusVisible`*, `noFocusVisible`
- **Height**: `hFit`, `hFull`, `hAuto`, `hScreen`, `hDvh`
- **Hide**: `desktopHide`, `tabletHide`, `mobileHide`
- **Items**: `itemsStart`, `itemsEnd`, `itemsCenter`, `itemsBaseline`, `itemsStretch`
- **Justify**: `justifyStart`, `justifyEnd`, `justifyCenter`, `justifyBetween`, `justifyAround`, `justifyEvenly`, `justifyStretch`, `justifyBaseline`
- **Overflow**: `overflowAuto`, `overflowHidden`, `overflowClip`, `overflowVisible`, `overflowScroll`, `overflowXAuto`, `overflowYAuto`, `overflowXHidden`, `overflowYHidden`, `overflowXClip`, `overflowYClip`, `overflowXVisible`, `overflowYVisible`, `overflowXScroll`, `overflowYScroll`
- **Position**: `relative`, `absolute`, `fixed`, `sticky`, `static`
- **Responsive Sizing**: `responsiveSizing`
- **Responsive Width**: `desktopWFull`, `tabletWFull`, `mobileWFull`
- **Show**: `desktopShow`, `tabletShow`, `mobileShow`
- **Whitespace**: `whitespaceNowrap`, `whitespaceNormal`, `whitespacePre`, `whitespacePreWrap`, `whitespacePreLine`, `whitespaceBreakSpaces`
- **Width**: `wFull`, `wFit`*, `wAuto`, `wScreen`
