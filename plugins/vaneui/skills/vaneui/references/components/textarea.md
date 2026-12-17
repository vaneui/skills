---
componentKey: textarea
importPath: 'import { Textarea } from "@vaneui/ui"'
sourceUrl: https://github.com/vaneui/vaneui/blob/main/src/components/ui/textarea/Textarea.tsx
since: 1.1.0
---

Textarea is for comments, descriptions and other free-form text; a name, an email address or a number belongs in a single-line [Input](./input.md). A Textarea inside a [Label](./label.md) or a [Field](./field.md) takes its size from that parent unless it sets its own.

## Basic usage

Textarea is an Input that wraps lines. It shares the Input size ramp and appearance props, and renders a real `<textarea>`, so every native attribute works.

```tsx
<Textarea placeholder="What changed in this release?" rows={4}/>
```

It resizes vertically by default and has a minimum height of three lines, so an empty textarea never collapses to a single row.

## Sizes

```tsx
<Col>
  <Textarea xs placeholder="xs"/>
  <Textarea placeholder="sm (default)"/>
  <Textarea md placeholder="md"/>
  <Textarea lg placeholder="lg"/>
  <Textarea xl placeholder="xl"/>
</Col>
```

## Variants

Textarea is `outline` by default. Use `filled` for a solid background, and the appearance props for status colour.

```tsx
<Col>
  <Row flexWrap itemsStretch>
    <Textarea className="w-56" placeholder="Outline (default)"/>
    <Textarea className="w-56" success placeholder="Outline success"/>
    <Textarea className="w-56" danger placeholder="Outline danger"/>
  </Row>
  <Row flexWrap itemsStretch>
    <Textarea className="w-56" filled placeholder="Filled"/>
    <Textarea className="w-56" filled success placeholder="Filled success"/>
    <Textarea className="w-56" filled danger placeholder="Filled danger"/>
  </Row>
</Col>
```

A filled field's placeholder reaches 4.5:1 on its fill (from `@vaneui/ui` 1.13.0). On the neutral fills it is lighter than a value; a status fill leaves no room for that (its text is 4.5 to 5.3:1), so the placeholder takes the text color, and the label tells the user what the field asks for. Prefer `outline` fields where an empty field should look empty.

## Shapes

```tsx
<Col>
  <Textarea rows={2} placeholder="Squircle, the default"/>
  <Textarea sharp rows={2} placeholder="Sharp"/>
  <Textarea pill rows={2} placeholder="Pill"/>
</Col>
```

## States

`invalid` paints a danger border and ring and emits `aria-invalid="true"`. Unlike `Input`, a Textarea shows no overlaid alert icon: a single-line field has one obvious place to put one, a box that grows does not. The border is therefore the only *visual* cue on its own, so pair `invalid` with a `Field` and let the `error` message carry the reason. It renders in danger text below the box and is linked with `aria-describedby`.

Note that the value itself never turns red. Colouring what the user typed hurts readability and says nothing about what is wrong.

```tsx
<Col>
  <Textarea aria-label="Notes" placeholder="Default"/>
  <Field label="Release notes" error="Tell us at least a sentence about what changed.">
    <Textarea defaultValue="Too short"/>
  </Field>
  <Textarea aria-label="Notes" disabled defaultValue="Disabled"/>
  <Textarea aria-label="Notes" readOnly defaultValue="Read only"/>
</Col>
```

## Growing with the text

`autosize` makes the box grow as the user types, from its minimum height (three lines, or `rows`) up, and drops the resize handle. Browsers with `field-sizing: content` size it in CSS. In the others (before Safari 26.2 and Firefox 152), the box keeps its rows and its resize handle: since `@vaneui/ui` 1.8.6 no script fits the height to the text there. Set a `max-h-*` class to stop the growth, and the box scrolls from there. `autosize` needs `@vaneui/ui` 1.8.0 or later.

```tsx
<Textarea autosize rows={2} placeholder="Type a few lines, the box grows with them"/>
```

## Resize handle

The default `resizeY` lets the user drag the box taller. `resizeNone` removes the handle, `resizeX` resizes the width and `resize` both. These props need `@vaneui/ui` 1.8.0 or later.

```tsx
<Col>
  <Textarea resizeNone placeholder="resizeNone: a fixed box"/>
  <Textarea resize placeholder="resize: drag in both directions"/>
</Col>
```

## With a label and help text

```tsx
<Field label="Release notes" description="Markdown is supported.">
  <Textarea rows={3} placeholder="What changed?"/>
</Field>
```

## Frequently asked questions

### How do I set the height of a Textarea?

Pass `rows`. Without `rows`, a Textarea is at least three lines tall; with `rows` set, that minimum no longer applies, so `rows={2}` gives a two-line box and `rows={8}` a taller one. The text size and padding follow the size prop, so the same `rows` gives a taller box at `xl` than at `sm` (from `sm` to `lg` the text stays 14px and only the padding grows). The user can still drag the bottom edge to resize it, unless you pass `resizeNone`.

### Can a Textarea grow with its content?

Yes, with `autosize`, as [Growing with the text](#growing-with-the-text) shows. It uses `field-sizing: content` where the browser has it. Where it does not (before Safari 26.2 and Firefox 152), the box keeps its rows and its resize handle. To turn off manual resizing without the growth, pass `resizeNone`. Before `@vaneui/ui` 1.8.0, set `field-sizing: content` in a class of your own and `style={{ resize: 'none' }}`.

### How do I show a character count?

Make the Textarea controlled, set `maxLength`, and put the count in the `description` of the [Field](./field.md) around it, for example `description={text.length + ' of 280 characters'}`. The browser stops input at `maxLength`. The description is linked to the textarea with `aria-describedby`, so a screen reader reads the count when the field gets focus.

## All props

Boolean props by category. `*` marks a default; pass at most one value per category.

- **Appearance**: `primary`*, `accent`, `secondary`, `tertiary`, `success`, `danger`, `warning`, `info`, `inheritAppearance`
- **Autosize**: `autosize`
- **Disabled**: `disabled`
- **Flex**: `flex1`, `flexAuto`, `flexNone`
- **Font Family**: `fontSans`*, `fontSerif`, `fontMono`, `fontHeading`
- **Font Style**: `italic`, `notItalic`
- **Font Weight**: `fontThin`, `fontExtralight`, `fontLight`, `fontNormal`*, `fontMedium`, `fontSemibold`, `fontBold`, `fontExtrabold`, `fontBlack`
- **Padding**: `padding`*, `paddingX`, `paddingY`, `noPadding`
- **Read Only**: `readOnly`
- **Resize**: `resizeY`*, `resizeX`, `resize`, `resizeNone`
- **Shape**: `pill`, `sharp`, `rounded`, `squircle`*
- **Shrink**: `noShrink`
- **Size**: `xs`, `sm`*, `md`, `lg`, `xl`
- **Skeleton**: `skeleton`
- **Text Align**: `textLeft`, `textCenter`, `textRight`, `textJustify`, `textStart`, `textEnd`
- **Text Decoration**: `underline`, `lineThrough`, `noUnderline`, `overline`
- **Text Transform**: `uppercase`, `lowercase`, `capitalize`, `normalCase`
- **Truncate**: `truncate`, `lineClamp2`, `lineClamp3`, `lineClamp4`, `lineClamp5`, `noTruncate`
- **Validity**: `invalid`
- **Variant**: `filled`, `outline`*, `ghost`
- **Align Self**: `alignSelfAuto`, `alignSelfStart`, `alignSelfEnd`, `alignSelfCenter`, `alignSelfStretch`, `alignSelfBaseline`
- **Border**: `border`, `borderT`, `borderB`, `borderL`, `borderR`, `borderX`, `borderY`, `borderStart`, `borderEnd`, `noBorder`
- **Cursor**: `cursorPointer`, `cursorDefault`, `cursorNotAllowed`, `cursorNone`, `cursorText`, `cursorMove`, `cursorWait`
- **Display**: `inline`, `block`, `inlineBlock`, `flex`, `inlineFlex`, `grid`, `inlineGrid`, `contents`, `table`, `tableCell`, `hidden`
- **Flex Direction**: `row`, `column`, `rowReverse`, `columnReverse`
- **Focus Visible**: `focusVisible`*, `noFocusVisible`
- **Gap**: `gap`, `gapXs`, `gapSm`, `gapMd`, `gapLg`, `gapXl`, `noGap`
- **Height**: `hFit`, `hFull`, `hAuto`, `hScreen`, `hDvh`
- **Hide**: `desktopHide`, `tabletHide`, `mobileHide`
- **Items**: `itemsStart`, `itemsEnd`, `itemsCenter`, `itemsBaseline`, `itemsStretch`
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
- **Whitespace**: `whitespaceNowrap`, `whitespaceNormal`, `whitespacePre`, `whitespacePreWrap`, `whitespacePreLine`, `whitespaceBreakSpaces`
- **Width**: `wFull`*, `wFit`, `wAuto`, `wScreen`
- **Wrap**: `flexWrap`, `flexNoWrap`, `flexWrapReverse`
