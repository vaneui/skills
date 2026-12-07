---
name: responsive-layout
description: "Use when writing or changing the layout of a web page or screen (rows, grids, sidebars, tables, forms, cards, headers) so it holds up at phone, tablet and desktop widths: new pages, restructured layouts, making something responsive, or a layout that breaks on mobile. Covers the page column, insets and spacing, what each row does when the screen narrows, grids, sidebars, tables, forms and long content, with wireframes for eight common screens (app shell, settings, dashboard, list and detail, data table, pricing, sign-in, landing sections). Framework-agnostic."
---

# Responsive layout

Most layout bugs agents ship show up only on a phone: a card that is wider than the ones below it, cards that shrink and center when a row stacks, a page that scrolls sideways. They come from a handful of decisions made, or skipped, while writing the desktop version. Make them on purpose.

If the project uses a component library, express every rule below through its layout components and props. If that library has its own skill, its rules decide how the code is written; this skill decides what the result must look like.

## 1. Pick the pattern and sketch it

Name what the screen is for and pick the closest pattern in [references/patterns.md](references/patterns.md): app shell, settings, dashboard, list and detail, data table, pricing, sign-in, landing sections. Sketch it at desktop and phone width (a few lines of ASCII is enough) before writing code. The sketch shows each row's phone behaviour, which is where most bugs start.

## 2. One page column

- Every block on the page shares one column: the same left and right edge. Full-bleed bands (a hero background, a footer) may span the window, but their content returns to the column.
- Set the column once, on the page container: a max width (about 72 to 80rem for apps, 65 to 75 characters for reading) and a side gutter (16px on phones, 24px on tablets, 32px and up on desktops).
- One inset per level. A padded container's children do not add their own padding unless they are surfaces with a border or background (cards, panels). A padded wrapper inside a padded wrapper is the most common cause of blocks with different edges on a phone.
- Cards inside a card only when the inner ones are real objects (a list of items), not to group content.

## 3. Spacing from a scale

- Pick four to six spacing steps and use only those.
- Space by relationship: items in a group closer together than groups, groups closer than sections. Whitespace groups content before borders and backgrounds do.
- Put spacing on the parent (`gap`), not margins on children. Margins collapse, double and leak when the order changes.

## 4. Decide what every row does when the screen narrows

For each horizontal row, choose one and write it down in the sketch:

| Behaviour | Use for | Watch for |
|---|---|---|
| Stack into a column | Cards side by side, form field pairs, a sidebar and content | The stacked items must fill the width. A row that centers its items keeps centering them after it stacks, so they shrink to their content: switch cross-axis alignment to stretch at the same breakpoint. |
| Wrap | Tags, chips, filter buttons, toolbar groups | Keep the gap on both axes. |
| Scroll inside itself | Tabs, a long toolbar, a wide table, a code block | The scroll lives on that element, never on the page. Show that more exists (fade or cut item). |
| Hide or move | Secondary navigation, a sidebar, helper panels | Whatever is hidden must still be reachable (a menu button, a drawer). |

Action rows: on a phone, put the primary action where the thumb is, full width or first in a stacked group; keep the visual order consistent with the reading order.

## 5. Grids

- Change the column count with the width (4, 2, 1 or 3, 2, 1), or let it follow the content with auto-fit and a minimum track width.
- Avoid a lone item in the last row: pick counts that the item count fills, or let the last row stretch.
- Items in one grid row share a height; content sets it, never a fixed height.

## 6. Content that changes size

- Text measure: 45 to 75 characters for body text. Headings balance their lines.
- Forms: one column, about 32 to 40rem wide, labels above fields on phones. Field pairs (first and last name) may sit side by side on wider screens and stack below.
- Flex children that hold text need `min-width: 0`, or long words push the page wider.
- Plan for the long case: names, emails, prices, translations. Truncate on purpose (ellipsis and the full text on hover or in a title), never by accident.
- Never fix the height of anything that holds content. For full-screen sections, use dynamic viewport units (`dvh`).
- Loading, empty and error states take the same space as the content they replace.

## 7. Navigation, sidebars and tables

- A sidebar becomes a menu button and a drawer below tablet width. The current page stays visible (a title, a breadcrumb).
- Tabs scroll horizontally on a phone or become a select when there are many.
- A wide table scrolls inside its own container, or, when the user compares a few fields per row, turns into stacked cards. Numbers align right with tabular figures.

## 8. Breakpoints

Use the project's breakpoints. Know whether its responsive styles are mobile-first (they add styles above a width) or desktop-first (they change styles below a width), because that decides which version is the base. Check each layout on both sides of every breakpoint it uses, at a 360px phone, and at 320px for the extreme case.

## 9. Check before you finish

Open the page at 360, 768, 1024 and 1280px. If the `ui-check` skill is installed, run its script: it reports sideways scroll, clipped text, cards off the page column and stacked items with uneven edges. Otherwise look for these yourself, at least at 360px:

- Nothing scrolls sideways; no text is cut off.
- Every block shares the page column's edges; stacked cards fill it.
- The primary action is visible without hunting.
- Spacing between groups is larger than spacing inside them.
