---
componentKey: code
importPath: 'import { Code } from "@vaneui/ui"'
sourceUrl: https://github.com/vaneui/vaneui/blob/main/src/components/ui/code/Code.tsx
since: 0.9.0
---

Code sets apart the parts of a sentence that a reader would type or copy, such as a package name, a hook or a prop value. It renders a native `<code>` that wraps with the sentence around it, so it suits short snippets rather than multi-line listings. For keys the reader presses, use [Kbd](./kbd.md), and for a phrase that only needs emphasis, a [Mark](./mark.md) highlight.

## Basic usage

Inline code snippets with default styling. `Code` aligns to the surrounding text's baseline, so it lines up with the text it's inlined in. Pass `href` to render `Code` as `<a>` instead of `<code>`. A focus-visible outline auto-enables when `href` is set.

```tsx
<Col>
  <Text>Run <Code>npm install</Code> to install packages.</Text>
  <Text>Declare a constant with <Code>{"const x = 'value'"}</Code>.</Text>
</Col>
```

## Sizes

Code elements in different sizes: `xs`, `sm`, `md`, `lg`, `xl`.

```tsx
<Col>
  <Text>Size xs: <Code xs>{"console.log('Hello')"}</Code></Text>
  <Text>Size sm: <Code sm>{"console.log('Hello')"}</Code></Text>
  <Text>Size md: <Code md>{"console.log('Hello')"}</Code></Text>
  <Text>Size lg: <Code lg>{"console.log('Hello')"}</Code></Text>
  <Text>Size xl: <Code xl>{"console.log('Hello')"}</Code></Text>
</Col>
```

## Appearances

Different appearance colors for inline code.

```tsx
<Row flexWrap>
  <Code primary>primary code</Code>
  <Code accent>accent code</Code>
  <Code secondary>secondary code</Code>
  <Code tertiary>tertiary code</Code>
  <Code success>success code</Code>
  <Code danger>danger code</Code>
  <Code warning>warning code</Code>
  <Code info>info code</Code>
  <Code inheritAppearance>inheritAppearance code</Code>
</Row>
```

## Variants

Code defaults to `outline` variant. Use `filled` for stronger visual emphasis.

```tsx
<Col>
  <Text>Default outline: <Code>npm install</Code> then <Code>npm run build</Code></Text>
  <Text>Filled: <Code filled>git commit</Code> then <Code filled>git push</Code></Text>
  <Text>Colored filled: <Code success filled>200 OK</Code> <Code danger filled>500 Error</Code> <Code warning filled>deprecated</Code></Text>
</Col>
```

## Shapes

Code supports `squircle` (default), `rounded`, `pill`, and `sharp` border-radius styles.

```tsx
<Row flexWrap>
  <Code rounded>rounded</Code>
  <Code pill>pill</Code>
  <Code sharp>sharp</Code>
</Row>
```

## Code in context

Code elements used within text content.

```tsx
<Col>
  <Text>
    To create a new React component, use <Code>{"function Component() {}"}</Code> or
    the arrow function syntax <Code>{"const Component = () => {}"}</Code>.
  </Text>
  <p>
    Install the package with <Code primary>npm i @vaneui/ui</Code> and then
    import it using <Code>{'import { Button } from "@vaneui/ui"'}</Code>.
  </p>
  <Text>
    The <Code info>useState</Code> hook returns an array with two elements:
    the current state value and a setter function like <Code info>[state, setState]</Code>.
  </Text>
</Col>
```

## In heading context

Code uses an em-based geometry pipeline: at the default `md` size it renders at ~87.5% of the surrounding text's font-size, with padding and border-radius scaling proportionally. The same `<Code>` looks right inside body copy, a subheading, a section heading, or a page title.

```tsx
<Col>
  <Text>Body text with <Code>npm install</Code> inline.</Text>
  <Title>Subheading: run <Code>npm run build</Code> first.</Title>
  <SectionTitle>Section: <Code>useState</Code> hook</SectionTitle>
  <PageTitle><Code>@vaneui/ui</Code></PageTitle>
</Col>
```

## As Link

Add `href` to render the `Code` element as an `<a>` tag. A keyboard focus-visible outline auto-renders so the link is reachable via Tab; opt out with `noFocusVisible`.

```tsx
<Col>
  <Text>Install <Code href="https://npmjs.com/package/@vaneui/ui" target="_blank" rel="noopener noreferrer">@vaneui/ui</Code> from npm.</Text>
  <Text>The <Code href="https://react.dev/reference/react/useState" target="_blank" rel="noopener noreferrer" info>useState</Code> hook returns a value and a setter.</Text>
  <Text>See the <Code href="/docs/getting-started/installation" filled success>install guide</Code> for setup steps.</Text>
</Col>
```

## Next.js Link integration

Use the `tag` prop to render `Code` as a Next.js `Link` for client-side navigation.

```tsx
import Link from 'next/link';
import { Code, Text } from '@vaneui/ui';

<Text>
  Read the <Code href="/docs/getting-started" tag={Link}>getting started guide</Code> for setup steps.
</Text>
```

## Frequently asked questions

### How do I show a multi-line code block?

Code is for inline snippets: it renders an inline `<code>`. For a listing of several lines, render a `<pre>` through your own syntax highlighter, or a `Text` with `tag="pre"` and `fontMono` for plain output such as a log. With [@vaneui/md](../guides/markdown.md), a fenced code block in Markdown renders as a code block on its own.

### Why does inline code overflow its container on a phone?

Code wraps with its sentence: it breaks at its spaces, a token longer than the line (a key, a hash) breaks anywhere, and every line keeps the chip's padding and corners. Pass `whitespaceNowrap` to keep a short command on one line. Before `@vaneui/ui` 1.13.0 Code defaulted to `whitespaceNowrap`, so a long snippet ran past a narrow column. In a table cell a token keeps its whole width, so a column of prop names or keys is as wide as its longest one (from `@vaneui/ui` 1.13.1). Code takes the same `whitespace` and `wordBreak` props as the other inline components. To keep it on one line in a `Row` instead, pass `truncate minW0`: the Code shrinks with the row and ends in an ellipsis (from `@vaneui/ui` 1.12.1).

### Why is inline code gray when I set no appearance?

Code defaults to the `secondary` appearance, a neutral tint. Pass another appearance, such as `info` or `success`, on a snippet that should stand out, as in [Appearances](#appearances). To change the default for an app, set `themeDefaults={{ code: { info: true } }}` on a `ThemeProvider`; Code has a flat theme node.

## All props

Boolean props by category. `*` marks a default; pass at most one value per category.

- **Appearance**: `primary`, `accent`, `secondary`*, `tertiary`, `success`, `danger`, `warning`, `info`, `inheritAppearance`
- **Disabled**: `disabled`
- **Flex**: `flex1`, `flexAuto`, `flexNone`
- **Font Family**: `fontSans`, `fontSerif`, `fontMono`*, `fontHeading`
- **Font Style**: `italic`, `notItalic`
- **Font Weight**: `fontThin`, `fontExtralight`, `fontLight`, `fontNormal`*, `fontMedium`, `fontSemibold`, `fontBold`, `fontExtrabold`, `fontBlack`
- **Inherit Size**: `inheritSize`, `noInheritSize`
- **Min W**: `minW0`
- **Padding**: `padding`*, `paddingX`, `paddingY`, `noPadding`
- **Shape**: `pill`, `sharp`, `rounded`, `squircle`*
- **Shrink**: `noShrink`
- **Size**: `xs`, `sm`, `md`*, `lg`, `xl`
- **Skeleton**: `skeleton`
- **Text Align**: `textLeft`, `textCenter`, `textRight`, `textJustify`, `textStart`, `textEnd`
- **Text Decoration**: `underline`, `lineThrough`, `noUnderline`, `overline`
- **Text Transform**: `uppercase`, `lowercase`, `capitalize`, `normalCase`
- **Truncate**: `truncate`, `lineClamp2`, `lineClamp3`, `lineClamp4`, `lineClamp5`, `noTruncate`
- **Variant**: `filled`, `outline`*, `ghost`
- **Word Break**: `breakNormal`, `breakWords`, `breakAll`, `breakKeep`
- **Border**: `border`, `borderT`, `borderB`, `borderL`, `borderR`, `borderX`, `borderY`, `borderStart`, `borderEnd`, `noBorder`
- **Cursor**: `cursorPointer`, `cursorDefault`, `cursorNotAllowed`, `cursorNone`, `cursorText`, `cursorMove`, `cursorWait`
- **Display**: `inline`*, `block`, `inlineBlock`, `flex`, `inlineFlex`, `grid`, `inlineGrid`, `contents`, `table`, `tableCell`, `hidden`
- **Flex Direction**: `row`, `column`, `rowReverse`, `columnReverse`
- **Focus Visible**: `focusVisible`, `noFocusVisible`
- **Gap**: `gap`, `gapXs`, `gapSm`, `gapMd`, `gapLg`, `gapXl`, `noGap`
- **Height**: `hFit`*, `hFull`, `hAuto`, `hScreen`, `hDvh`
- **Hide**: `desktopHide`, `tabletHide`, `mobileHide`
- **Items**: `itemsStart`, `itemsEnd`, `itemsCenter`, `itemsBaseline`, `itemsStretch`
- **Justify**: `justifyStart`, `justifyEnd`, `justifyCenter`, `justifyBetween`, `justifyAround`, `justifyEvenly`, `justifyStretch`, `justifyBaseline`
- **Overflow**: `overflowAuto`, `overflowHidden`, `overflowClip`, `overflowVisible`, `overflowScroll`, `overflowXAuto`, `overflowYAuto`, `overflowXHidden`, `overflowYHidden`, `overflowXClip`, `overflowYClip`, `overflowXVisible`, `overflowYVisible`, `overflowXScroll`, `overflowYScroll`
- **Position**: `relative`, `absolute`, `fixed`, `sticky`, `static`
- **Responsive Sizing**: `responsiveSizing`
- **Responsive Width**: `desktopWFull`, `tabletWFull`, `mobileWFull`
- **Ring**: `insetRing`, `noInsetRing`*
- **Shadow**: `shadow`, `shadowXs`, `shadowSm`, `shadowMd`, `shadowLg`, `shadowXl`, `noShadow`
- **Show**: `desktopShow`, `tabletShow`, `mobileShow`
- **Transition**: `transition`*, `noTransition`
- **Transparent**: `transparent`
- **Whitespace**: `whitespaceNowrap`, `whitespaceNormal`, `whitespacePre`, `whitespacePreWrap`, `whitespacePreLine`, `whitespaceBreakSpaces`
- **Width**: `wFull`, `wFit`*, `wAuto`, `wScreen`
- **Wrap**: `flexWrap`, `flexNoWrap`, `flexWrapReverse`
