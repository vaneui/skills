---
componentKey: iconButton
importPath: 'import { IconButton } from "@vaneui/ui"'
sourceUrl: https://github.com/vaneui/vaneui/blob/main/src/components/ui/iconButton/IconButton.tsx
since: 1.0.0
---

IconButton is for a toolbar action or a dismiss control that has no room for a text label. It renders a `<button>` with the same `sm` default size as [Button](./button.md), so it lines up with a Button placed beside it. Like Button, IconButton sets no `type`, so inside a `<form>` it submits the form unless it has `type="button"` (see [Forms](../guides/forms.md)).

## Basic usage

Drop an icon directly inside the `IconButton`, and name the action in `aria-label`: the icon alone gives a screen reader nothing to read.

```tsx
<Row>
  <Text>Quarterly report.pdf</Text>
  <IconButton aria-label="Download report"><Download /></IconButton>
  <IconButton danger aria-label="Delete report"><Trash /></IconButton>
</Row>
```

## When an IconButton fits and when a Button with text does

Use IconButton for an action whose icon readers know without a label: close, search, menu, more actions, and the edit and delete actions repeated on every row of a table. Choose another component when:

- [The icon is not one readers know](../guides/icons.md#a-word-beside-an-icon-that-is-not-obvious) (an arrow, a bolt, a glyph of your own), or the action is the main one of its region: use a [Button](./button.md) with text, and keep the icon beside the text if it helps.
- The icon only illustrates and does nothing on click: use [Icon](./icon.md).
- The icon opens a list of actions: make the IconButton the trigger of a [Menu](./menu.md), which gives it `aria-haspopup` and `aria-expanded`.

## Sizes

IconButton supports five sizes: `xs`, `sm` (default), `md`, `lg`, `xl`. Size drives the button's dimensions, padding, and border-radius; the aspect ratio stays square at every size. The sides are 24, 32, 36, 40 and 48px from `xs` to `xl`, the same heights as Button.

```tsx
<Row flexWrap itemsEnd>
  <Col itemsCenter>
    <IconButton xs aria-label="Favorite"><Star /></IconButton>
    <Text sm secondary>xs</Text>
  </Col>
  <Col itemsCenter>
    <IconButton sm aria-label="Favorite"><Star /></IconButton>
    <Text sm secondary>sm</Text>
  </Col>
  <Col itemsCenter>
    <IconButton md aria-label="Favorite"><Star /></IconButton>
    <Text sm secondary>md</Text>
  </Col>
  <Col itemsCenter>
    <IconButton lg aria-label="Favorite"><Star /></IconButton>
    <Text sm secondary>lg</Text>
  </Col>
  <Col itemsCenter>
    <IconButton xl aria-label="Favorite"><Star /></IconButton>
    <Text sm secondary>xl</Text>
  </Col>
</Row>
```

## Appearances

Each `appearance` prop maps to a semantic color from the active theme. `primary` is the default.

```tsx
<Row flexWrap>
  <IconButton aria-label="Favorite"><Star /></IconButton>
  <IconButton secondary aria-label="Like"><Heart /></IconButton>
  <IconButton success aria-label="Confirm"><Check /></IconButton>
  <IconButton danger aria-label="Delete"><Trash /></IconButton>
  <IconButton warning aria-label="Notifications"><Bell /></IconButton>
  <IconButton info aria-label="Show info"><Info /></IconButton>
</Row>
```

## Variants

IconButton has three variants: `outline` (default), `filled` and `ghost`. `ghost` has no border, and tints its background only under the pointer or when pressed.

```tsx
<Col>
  <Row flexWrap>
    <IconButton aria-label="Favorite"><Star /></IconButton>
    <IconButton secondary aria-label="Like"><Heart /></IconButton>
    <IconButton success aria-label="Confirm"><Check /></IconButton>
    <IconButton danger aria-label="Delete"><Trash /></IconButton>
    <IconButton warning aria-label="Notifications"><Bell /></IconButton>
    <IconButton info aria-label="Show info"><Info /></IconButton>
  </Row>
  <Row flexWrap>
    <IconButton filled aria-label="Favorite"><Star /></IconButton>
    <IconButton filled secondary aria-label="Like"><Heart /></IconButton>
    <IconButton filled success aria-label="Confirm"><Check /></IconButton>
    <IconButton filled danger aria-label="Delete"><Trash /></IconButton>
    <IconButton filled warning aria-label="Notifications"><Bell /></IconButton>
    <IconButton filled info aria-label="Show info"><Info /></IconButton>
  </Row>
  <Row flexWrap>
    <IconButton ghost aria-label="Favorite"><Star /></IconButton>
    <IconButton ghost secondary aria-label="Like"><Heart /></IconButton>
    <IconButton ghost success aria-label="Confirm"><Check /></IconButton>
    <IconButton ghost danger aria-label="Delete"><Trash /></IconButton>
    <IconButton ghost warning aria-label="Notifications"><Bell /></IconButton>
    <IconButton ghost info aria-label="Show info"><Info /></IconButton>
  </Row>
</Col>
```

## Shapes

IconButton supports `squircle` (default), `rounded`, `pill`, and `sharp`. `pill` makes a round button.

```tsx
<Row flexWrap>
  <Col itemsCenter>
    <IconButton filled aria-label="Favorite"><Star /></IconButton>
    <Text sm secondary>squircle (default)</Text>
  </Col>
  <Col itemsCenter>
    <IconButton pill filled aria-label="Favorite"><Star /></IconButton>
    <Text sm secondary>pill</Text>
  </Col>
  <Col itemsCenter>
    <IconButton sharp filled aria-label="Favorite"><Star /></IconButton>
    <Text sm secondary>sharp</Text>
  </Col>
</Row>
```

## States

### Disabled

Use `disabled` to prevent interaction.

```tsx
<Row flexWrap>
  <IconButton disabled aria-label="Favorite"><Star /></IconButton>
  <IconButton filled danger disabled aria-label="Delete"><Trash /></IconButton>
</Row>
```

### Loading state

Set `loading` to replace the icon with a spinner and auto-disable the button.

```tsx
<Row flexWrap>
  <IconButton loading aria-label="Refreshing"><RefreshCw /></IconButton>
  <IconButton loading filled danger aria-label="Deleting"><Trash /></IconButton>
  <IconButton loading lg aria-label="Saving"><Star /></IconButton>
</Row>
```

The ring is the `Spinner` component, sized from the button and colored by the button's own text color, so it reads correctly on every variant. Keep the `aria-label` describing the action: the button carries `aria-busy` while it spins, and the Spinner itself is decorative here.

```tsx
const [loading, setLoading] = useState(false);

return (
  <IconButton loading={loading} onClick={() => setLoading(true)} aria-label="Favorite">
    <Star />
  </IconButton>
);
```

## As Link

Pass `href` to render the IconButton as an `<a>` for navigation.

```tsx
<Row flexWrap>
  <IconButton
    href="https://github.com"
    target="_blank"
    aria-label="GitHub (opens in a new tab)"
  >
    <ExternalLink />
  </IconButton>
  <IconButton filled success href="#" aria-label="Open the changelog">
    <ExternalLink />
  </IconButton>
</Row>
```

## Next.js Link integration

Use the `as` prop to render the IconButton as a Next.js `Link` for client-side navigation.

```tsx
import Link from 'next/link';
import { IconButton } from '@vaneui/ui';
import { Settings } from 'lucide-react';

<IconButton href="/settings" as={Link} aria-label="Settings"><Settings /></IconButton>
```

## IconButton do and don't

**Do:** name the action, and its object when a row has several: `aria-label="Delete invoice"`. A screen reader reads only the label, so it must say what a click does, in sentence case like a visible label.

**Don't:** name the icon (`aria-label="Trash"`) or leave the label out. The reader hears "Trash, button" with no hint of the outcome, or only "button".

**Do:** keep the `aria-label` and add a [Tooltip](./tooltip.md) with the same words for sighted readers, since it shows on hover and on keyboard focus.

**Don't:** rely on `title` alone. It counts as a name, but the browser shows it only after a pause on hover, never on keyboard focus or a tap.

## IconButton keyboard and screen reader support

IconButton renders a native `<button>`, or an `<a>` with `href`, so the browser supplies the role and the keys: Enter and Space activate the button, and Enter follows the link. A focus ring shows on keyboard focus, and `disabled` and `loading` behave as on [Button](./button.md#button-keyboard-and-screen-reader-support).

A development build logs a console warning for an IconButton that has no `aria-label`, `aria-labelledby` or `title`.

```tsx
<Row flexWrap>
  <IconButton aria-label="Add to favorites"><Star /></IconButton>
  <IconButton secondary aria-label="Like"><Heart /></IconButton>
  <IconButton danger aria-label="Delete"><Trash /></IconButton>
</Row>
```

What you add besides the label:

- `type="button"` on an IconButton inside a `<form>`, such as the remove control of a row, or the click submits the form.
- `aria-pressed` on an IconButton that toggles a setting, such as bold in a text toolbar, together with a visible change such as `filled`. VaneUI sets neither for you, and the label stays the same in both states.

The wider rules are on the [Accessibility](../guides/accessibility.md) foundations page.

## Customizing

Set app-wide IconButton defaults with `ThemeProvider`'s `themeDefaults`:

```tsx
<ThemeProvider themeDefaults={{
  iconButton: { secondary: true, pill: true, lg: true },
}}>
  <IconButton aria-label="Favorite"><Star /></IconButton>
</ThemeProvider>
```

## Frequently asked questions

### Why don't my Button theme defaults apply to IconButton?

IconButton has its own theme node, `iconButton`, so defaults set on `button.main` never reach it. Set both when the two should match: `themeDefaults={{ button: { main: { pill: true } }, iconButton: { pill: true } }}`. The `iconButton` node is flat, with no `main` level, and the same split applies to `extraClasses`.

### Does a Tooltip give an IconButton its accessible name?

No. A [Tooltip](./tooltip.md) describes its trigger through `aria-describedby`, and only while it is open, so it adds a description rather than a name. Keep the `aria-label` on the IconButton and add the Tooltip for sighted pointer and keyboard users. The label and the hint can use the same words.

### Why does my icon's `size` prop have no effect inside an IconButton?

IconButton sizes every SVG inside it from its own size prop, with CSS `width` and `height`, and CSS wins over the `width` and `height` attributes an icon component sets from its `size` prop. Change the button's size instead (`lg`, `xl`), or give the SVG a `size-*` class, which opts it out of that rule. `Button` and `Icon` size their SVGs the same way.

### Can an IconButton use the `ghost` variant?

Yes. IconButton takes the same three variants as Button: `outline` (the default), `filled` and `ghost`. `ghost` renders a transparent background with no border and an appearance-colored icon, and tints the background on hover. It suits a close control or a row of secondary toolbar actions; the [removable chips](./chip.md#removable-chips) example uses `<IconButton xs ghost>`.

## All props

Boolean props by category. `*` marks a default; pass at most one value per category.

- **Appearance**: `primary`*, `accent`, `secondary`, `tertiary`, `success`, `danger`, `warning`, `info`, `inheritAppearance`
- **Disabled**: `disabled`
- **Flex**: `flex1`, `flexAuto`, `flexNone`
- **Font Family**: `fontSans`, `fontSerif`, `fontMono`, `fontHeading`
- **Font Style**: `italic`, `notItalic`
- **Font Weight**: `fontThin`, `fontExtralight`, `fontLight`, `fontNormal`, `fontMedium`*, `fontSemibold`, `fontBold`, `fontExtrabold`, `fontBlack`
- **Inherit Size**: `inheritSize`, `noInheritSize`
- **Padding**: `padding`*, `paddingX`, `paddingY`, `noPadding`
- **Shape**: `pill`, `sharp`, `rounded`, `squircle`*
- **Shrink**: `noShrink`
- **Size**: `xs`, `sm`*, `md`, `lg`, `xl`
- **Skeleton**: `skeleton`
- **Text Align**: `textLeft`, `textCenter`, `textRight`, `textJustify`, `textStart`, `textEnd`
- **Text Decoration**: `underline`, `lineThrough`, `noUnderline`, `overline`
- **Text Transform**: `uppercase`, `lowercase`, `capitalize`, `normalCase`
- **Variant**: `filled`, `outline`*, `ghost`
- **Word Break**: `breakNormal`, `breakWords`, `breakAll`, `breakKeep`
- **Border**: `border`, `borderT`, `borderB`, `borderL`, `borderR`, `borderX`, `borderY`, `borderStart`, `borderEnd`, `noBorder`*
- **Cursor**: `cursorPointer`*, `cursorDefault`, `cursorNotAllowed`, `cursorNone`, `cursorText`, `cursorMove`, `cursorWait`
- **Display**: `inline`, `block`, `inlineBlock`, `flex`, `inlineFlex`*, `grid`, `inlineGrid`, `contents`, `table`, `tableCell`, `hidden`
- **Flex Direction**: `row`, `column`, `rowReverse`, `columnReverse`
- **Focus Visible**: `focusVisible`*, `noFocusVisible`
- **Gap**: `gap`, `gapXs`, `gapSm`, `gapMd`, `gapLg`, `gapXl`, `noGap`
- **Height**: `hFit`*, `hFull`, `hAuto`, `hScreen`, `hDvh`
- **Hide**: `laptopHide`, `tabletHide`, `mobileHide`
- **Items**: `itemsStart`, `itemsEnd`, `itemsCenter`*, `itemsBaseline`, `itemsStretch`
- **Justify**: `justifyStart`, `justifyEnd`, `justifyCenter`*, `justifyBetween`, `justifyAround`, `justifyEvenly`, `justifyStretch`, `justifyBaseline`
- **Overflow**: `overflowAuto`, `overflowHidden`, `overflowClip`, `overflowVisible`, `overflowScroll`, `overflowXAuto`, `overflowYAuto`, `overflowXHidden`, `overflowYHidden`, `overflowXClip`, `overflowYClip`, `overflowXVisible`, `overflowYVisible`, `overflowXScroll`, `overflowYScroll`
- **Position**: `relative`, `absolute`, `fixed`, `sticky`, `static`
- **Responsive Sizing**: `responsiveSizing`
- **Responsive Width**: `laptopWFull`, `tabletWFull`, `mobileWFull`
- **Ring**: `insetRing`*, `noInsetRing`
- **Shadow**: `shadow`, `shadowXs`, `shadowSm`, `shadowMd`, `shadowLg`, `shadowXl`, `noShadow`
- **Show**: `laptopShow`, `tabletShow`, `mobileShow`
- **Transition**: `transition`*, `noTransition`
- **Transparent**: `transparent`
- **Whitespace**: `whitespaceNowrap`, `whitespaceNormal`, `whitespacePre`, `whitespacePreWrap`, `whitespacePreLine`, `whitespaceBreakSpaces`
- **Width**: `wFull`, `wFit`*, `wAuto`, `wScreen`
- **Wrap**: `flexWrap`, `flexNowrap`, `flexWrapReverse`
