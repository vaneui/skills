---
componentKey: kbd
importPath: 'import { Kbd } from "@vaneui/ui"'
sourceUrl: https://github.com/vaneui/vaneui/blob/main/src/components/ui/kbd/Kbd.tsx
since: 1.0.0
---

Kbd shows a key the reader presses, on its own or as part of a shortcut. It renders the native `<kbd>` element, with a font slightly smaller than Code at the same size. It is a flat gray key with no border.

## Basic usage

Wrap each key in a `Kbd` of its own, inside the sentence that names the shortcut. Kbd defaults to a flat gray key with medium-weight text in the UI font (`fontSans`, `fontMedium`), no border (`noBorder`), and `md` size. `border` adds an edge and `fontMono` the monospace font. At `md` the text is 6/7 of the surrounding size: in 14px UI text it is an 18.4px key with 12px text.

```tsx
<Text>Press <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd> to search.</Text>
```

## When Kbd fits and when Code does

Use Kbd for each key the reader presses, in an instruction ("Press Esc to close") or in a list of shortcuts. Choose another component when:

- The reader types the text as a whole, such as a command or a value: use [Code](./code.md).
- The text names a control on the screen, such as a button or a menu item: write its label as plain text, because a Kbd tells the reader to press a key.

## Sizes

Kbd comes in five sizes: `xs`, `sm`, `md` (default), `lg`, `xl`.

```tsx
<Row flexWrap itemsEnd>
  <Col itemsCenter>
    <Kbd xs>Ctrl</Kbd>
    <Text sm secondary>xs</Text>
  </Col>
  <Col itemsCenter>
    <Kbd sm>Ctrl</Kbd>
    <Text sm secondary>sm</Text>
  </Col>
  <Col itemsCenter>
    <Kbd>Ctrl</Kbd>
    <Text sm secondary>md</Text>
  </Col>
  <Col itemsCenter>
    <Kbd lg>Ctrl</Kbd>
    <Text sm secondary>lg</Text>
  </Col>
  <Col itemsCenter>
    <Kbd xl>Ctrl</Kbd>
    <Text sm secondary>xl</Text>
  </Col>
</Row>
```

## Appearances

An appearance prop colors the key.

```tsx
<Row flexWrap>
  <Kbd primary>Ctrl</Kbd>
  <Kbd accent>Alt</Kbd>
  <Kbd secondary>Tab</Kbd>
  <Kbd tertiary>Esc</Kbd>
  <Kbd success>Enter</Kbd>
  <Kbd danger>Del</Kbd>
  <Kbd warning>Fn</Kbd>
  <Kbd info>F5</Kbd>
</Row>
```

## Variants

Kbd is `outline` by default, a flat gray key. `filled` paints a solid block.

```tsx
<Row flexWrap>
  <Kbd>outline, the default</Kbd>
  <Kbd filled>filled</Kbd>
  <Kbd ghost>ghost</Kbd>
</Row>
```

## Shapes

```tsx
<Row flexWrap>
  <Kbd>squircle, the default</Kbd>
  <Kbd rounded>rounded</Kbd>
  <Kbd sharp>sharp</Kbd>
  <Kbd pill>pill</Kbd>
</Row>
```

## Key combinations

Combine multiple `Kbd` elements to show keyboard shortcuts.

```tsx
<Col>
  <Text><Kbd>Ctrl</Kbd> + <Kbd>C</Kbd> to copy</Text>
  <Text><Kbd>Ctrl</Kbd> + <Kbd>V</Kbd> to paste</Text>
  <Text><Kbd>Ctrl</Kbd> + <Kbd>Shift</Kbd> + <Kbd>P</Kbd> for the command palette</Text>
  <Text><Kbd>Alt</Kbd> + <Kbd>Tab</Kbd> to switch windows</Text>
</Col>
```

## Kbd in running text

A Kbd sits inline in a sentence.

```tsx
<Col>
  <Text>Press <Kbd>Ctrl</Kbd> + <Kbd>S</Kbd> to save your work.</Text>
  <Text>Use <Kbd sm>Esc</Kbd> to close the dialog.</Text>
  <Text>Hit <Kbd info>F5</Kbd> to refresh the page.</Text>
</Col>
```

## Kbd in headings

Kbd sets its font size, padding and corner radius in `em`, so they scale with the surrounding text. The same `<Kbd>` keeps its look at body, subheading, section heading, and page title sizes.

```tsx
<Col>
  <Text>Press <Kbd>Ctrl</Kbd> + <Kbd>S</Kbd> to save.</Text>
  <Title>Subheading: hit <Kbd>Esc</Kbd> to close.</Title>
  <SectionTitle>Section: use <Kbd>Tab</Kbd> to focus</SectionTitle>
  <PageTitle><Kbd>Cmd</Kbd> + <Kbd>K</Kbd></PageTitle>
</Col>
```

## Shortcut table

In a list of shortcuts, each Row puts the action on one side and its keys on the other.

```tsx
<Col>
  <Row justifyBetween><Text>Undo</Text><Text><Kbd>Ctrl</Kbd> + <Kbd>Z</Kbd></Text></Row>
  <Row justifyBetween><Text>Redo</Text><Text><Kbd>Ctrl</Kbd> + <Kbd>Shift</Kbd> + <Kbd>Z</Kbd></Text></Row>
  <Row justifyBetween><Text>Find</Text><Text><Kbd>Ctrl</Kbd> + <Kbd>F</Kbd></Text></Row>
  <Row justifyBetween><Text>Save</Text><Text><Kbd>Ctrl</Kbd> + <Kbd>S</Kbd></Text></Row>
  <Row justifyBetween><Text>Select all</Text><Text><Kbd>Ctrl</Kbd> + <Kbd>A</Kbd></Text></Row>
</Col>
```

## Kbd do and don't

**Do:** use one Kbd per key, joined by " + " in the text: `<Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>`.

**Don't:** put a whole shortcut in one Kbd, such as `<Kbd>Ctrl + Shift + P</Kbd>`. Kbd keeps its text on one line, so a long shortcut cannot wrap on a narrow screen, and the keys no longer read as separate keys.

**Do:** name the keys as they are printed, for the reader's system: "Ctrl" and "Alt" on Windows and Linux, "Cmd" and "Option" on macOS.

**Don't:** show symbols alone, such as ⌘, ⌥ and ⇧. Readers who do not use a Mac may not know them, and a screen reader may read a symbol by its character name or skip it.

**Do:** offer a shortcut as a second way to run an action that also has a visible control.

**Don't:** make the shortcut the only way. People on a phone, on a screen reader or new to the product may never find it.

## Kbd keyboard and screen reader support

Kbd renders the native `<kbd>` element. It takes no focus, handles no keys and has no role of its own, so it needs nothing from the keyboard. A screen reader reads the key name as text in the sentence, usually without saying it is a key, so write the sentence around it to read well aloud: "Press Ctrl + K to search".

What you add belongs on the control the shortcut runs, not on the Kbd:

- `aria-keyshortcuts` on that control (`aria-keyshortcuts="Control+K"`), so assistive technology can tell the user about the shortcut.
- A way to turn off or change a shortcut that is a single letter, number or symbol key with no modifier, or to limit it to when its control has focus. WCAG 2.1.4 requires one of the three, so that speech input does not set it off by accident.

The checklist for every component is on the [Accessibility](../guides/accessibility.md) page.

## Frequently asked questions

### Should a whole shortcut go in one Kbd?

No. Use one Kbd for each key and join them with " + " in the text. Kbd keeps its text on one line, so a long shortcut inside a single element cannot wrap on a narrow screen. Separate elements also show the reader how many keys to press.

### Which key names should a cross-platform app show?

Show the names printed on the reader's own keyboard: "Cmd" and "Option" on macOS, "Ctrl" and "Alt" on Windows and Linux. When the platform is unknown, as on a static page, write both. Prefer words to symbols, since some readers do not know the Mac symbols.

### Does adding a Kbd register the keyboard shortcut?

No. Kbd only displays a key: it handles no events and takes no focus. Add the key handler to your application, set `aria-keyshortcuts` on the control the shortcut runs, and keep a visible control for the same action, so people without a hardware keyboard can still use it.

## All props

Boolean props by category. `*` marks a default; pass at most one value per category.

- **Appearance**: `primary`, `accent`, `secondary`*, `tertiary`, `success`, `danger`, `warning`, `info`, `inheritAppearance`
- **Disabled**: `disabled`
- **Flex**: `flex1`, `flexAuto`, `flexNone`
- **Font Family**: `fontSans`*, `fontSerif`, `fontMono`, `fontHeading`
- **Font Style**: `italic`, `notItalic`
- **Font Weight**: `fontThin`, `fontExtralight`, `fontLight`, `fontNormal`, `fontMedium`*, `fontSemibold`, `fontBold`, `fontExtrabold`, `fontBlack`
- **Inherit Size**: `inheritSize`, `noInheritSize`
- **Padding**: `padding`*, `paddingX`, `paddingY`, `noPadding`
- **Shape**: `pill`, `sharp`, `rounded`, `squircle`*
- **Shrink**: `noShrink`
- **Size**: `xs`, `sm`, `md`*, `lg`, `xl`
- **Skeleton**: `skeleton`
- **Text Align**: `textLeft`, `textCenter`, `textRight`, `textJustify`, `textStart`, `textEnd`
- **Text Decoration**: `underline`, `lineThrough`, `noUnderline`, `overline`
- **Text Transform**: `uppercase`, `lowercase`, `capitalize`, `normalCase`
- **Variant**: `filled`, `outline`*, `ghost`
- **Word Break**: `breakNormal`, `breakWords`, `breakAll`, `breakKeep`
- **Border**: `border`, `borderT`, `borderB`, `borderL`, `borderR`, `borderX`, `borderY`, `borderStart`, `borderEnd`, `noBorder`*
- **Cursor**: `cursorPointer`, `cursorDefault`, `cursorNotAllowed`, `cursorNone`, `cursorText`, `cursorMove`, `cursorWait`
- **Display**: `inline`*, `block`, `inlineBlock`, `flex`, `inlineFlex`, `grid`, `inlineGrid`, `contents`, `table`, `tableCell`, `hidden`
- **Flex Direction**: `row`, `column`, `rowReverse`, `columnReverse`
- **Focus Visible**: `focusVisible`, `noFocusVisible`
- **Gap**: `gap`, `gapXs`, `gapSm`, `gapMd`, `gapLg`, `gapXl`, `noGap`
- **Height**: `hFit`*, `hFull`, `hAuto`, `hScreen`, `hDvh`
- **Hide**: `laptopHide`, `tabletHide`, `mobileHide`
- **Items**: `itemsStart`, `itemsEnd`, `itemsCenter`, `itemsBaseline`, `itemsStretch`
- **Justify**: `justifyStart`, `justifyEnd`, `justifyCenter`, `justifyBetween`, `justifyAround`, `justifyEvenly`, `justifyStretch`, `justifyBaseline`
- **Overflow**: `overflowAuto`, `overflowHidden`, `overflowClip`, `overflowVisible`, `overflowScroll`, `overflowXAuto`, `overflowYAuto`, `overflowXHidden`, `overflowYHidden`, `overflowXClip`, `overflowYClip`, `overflowXVisible`, `overflowYVisible`, `overflowXScroll`, `overflowYScroll`
- **Position**: `relative`, `absolute`, `fixed`, `sticky`, `static`
- **Responsive Sizing**: `responsiveSizing`
- **Responsive Width**: `laptopWFull`, `tabletWFull`, `mobileWFull`
- **Ring**: `insetRing`, `noInsetRing`
- **Shadow**: `shadow`, `shadowXs`, `shadowSm`, `shadowMd`, `shadowLg`, `shadowXl`, `noShadow`
- **Show**: `laptopShow`, `tabletShow`, `mobileShow`
- **Transition**: `transition`*, `noTransition`
- **Transparent**: `transparent`
- **Whitespace**: `whitespaceNowrap`*, `whitespaceNormal`, `whitespacePre`, `whitespacePreWrap`, `whitespacePreLine`, `whitespaceBreakSpaces`
- **Width**: `wFull`, `wFit`*, `wAuto`, `wScreen`
- **Wrap**: `flexWrap`, `flexNowrap`, `flexWrapReverse`
