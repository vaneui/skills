# Screen patterns

Eight common screens, each with a desktop and a phone sketch, the structure, what changes as the screen narrows, and the mistakes to avoid. `[ ]` is a surface (card or panel), `( )` a button, `___` a field.

- [App shell](#app-shell)
- [Settings](#settings)
- [Dashboard](#dashboard)
- [List and detail](#list-and-detail)
- [Data table](#data-table)
- [Pricing](#pricing)
- [Sign-in](#sign-in)
- [Landing sections](#landing-sections)

## App shell

```
Desktop (1280)                           Phone (360)
+--------------------------------------+ +----------------------+
| Logo   Search........   (?) (Avatar) | | (=) Title     (Avatar)|
+---------+----------------------------+ +----------------------+
| Nav     | Page title         (New)   | | Page title           |
| > Home  |                            | | (New)                |
|   Items | content ...                | | content ...          |
|   Team  |                            | |                      |
+---------+----------------------------+ +----------------------+
```

- **Structure:** a header row; below it a row of sidebar and main content. The sidebar has a fixed width (14 to 18rem); the content takes the rest and holds the page column.
- **Narrowing:** below tablet width the sidebar hides and a menu button in the header opens it as a drawer. Header search collapses to an icon button. The page title and its primary action stay at the top of the content; on a phone the action can move under the title or into a bottom bar.
- **Mistakes:** the sidebar squeezing the content to 200px on a tablet; the drawer without a close button or focus trap; the current page not shown anywhere once the sidebar is hidden.

## Settings

```
Desktop                                  Phone
+---------+----------------------------+ +----------------------+
| Profile | Profile                    | | Settings  [Section v]|
| Billing | [ Name ____   Email ____   | | Profile              |
| Team    |   Bio _______________      | | [ Name ____________  |
|         |              (Cancel)(Save)| |   Email ___________  |
|         | ]                          | |   Bio _____________  |
|         | Danger zone                | |   (Save)  (Cancel)  ]|
|         | [ Delete account  (Delete)]| | Danger zone          |
+---------+----------------------------+ +----------------------+
```

- **Structure:** a section list (side navigation or tabs) and a column of sections. Each section is a heading, an optional line of help, and a card holding a one-column form with its own actions.
- **Narrowing:** the section list becomes a select or horizontal tabs at the top. Field pairs stack. The action row keeps its order; buttons may go full width.
- **Mistakes:** forms stretched to 70rem wide on desktop; a padded wrapper inside the padded card, so the form card ends up wider or narrower than the cards below it on a phone; Save buttons that are not `type="submit"` and Cancel buttons that are.

## Dashboard

```
Desktop                                  Phone
+--------------------------------------+ +----------------------+
| Overview                 (Last 30d v)| | Overview  (30d v)    |
| [Revenue] [Users] [Churn] [MRR]      | | [Revenue] [Users]    |
| [ Chart ..................] [ Top  ] | | [Churn]   [MRR]      |
| [ ........................] [ list ] | | [ Chart ............]|
| [ Recent activity table ...........] | | [ Top list .........]|
+--------------------------------------+ | [ Activity (cards) ]|
                                         +----------------------+
```

- **Structure:** a header row (title, period picker); a grid of stat cards; a two-column area (wide chart, narrow list); a full-width table.
- **Narrowing:** stat cards go 4, 2, 2 (two columns still fit a number on a phone). The chart and list stack, chart first. The table scrolls inside its card or turns into a list of rows.
- **Mistakes:** stat cards with fixed heights that clip a long number; charts with a fixed pixel width; four stat cards in one row on a phone.

## List and detail

```
Desktop                                  Phone (list)         Phone (detail)
+--------------+-----------------------+ +------------------+ +------------------+
| Search ____  | Subject          (..) | | Search ________  | | (<) Subject (..) |
| > Item one   | From, date            | | Item one         | | From, date       |
|   Item two   | Body ...              | | Item two         | | Body ...         |
|   Item three |                       | | Item three       | |                  |
+--------------+-----------------------+ +------------------+ +------------------+
```

- **Structure:** a list pane (20 to 24rem) and a detail pane. The selected item is marked in the list and reflected in the URL.
- **Narrowing:** below tablet width the panes become two screens: the list, then the detail with a back button. Deep links open the detail directly.
- **Mistakes:** both panes squeezed side by side on a phone; losing the scroll position of the list when coming back.

## Data table

```
Desktop                                  Phone
+--------------------------------------+ +----------------------+
| Orders                     (Export)  | | Orders     (Filter)  |
| Search ____ [Status v] [Date v]      | | Search ____________  |
| # | Customer | Status | Total | ...  | | [#1042   Paid        |
|---+----------+--------+-------+----  | |  Ana Diaz   $120.00] |
|   |          |        |       |      | | [#1041   Refunded    |
| < 1 2 3 >                 25 per page| | < 1 2 3 >            |
+--------------------------------------+ +----------------------+
```

- **Structure:** a header row, a filter toolbar, the table in a surface, pagination.
- **Narrowing:** filters collapse behind a Filter button. The table either scrolls inside its surface (keep the first column visible if you can) or becomes one card per row with the two or three fields that matter.
- **Mistakes:** the whole page scrolling sideways because of the table; truncated column headers; numbers left-aligned.

## Pricing

```
Desktop                                  Phone
+--------------------------------------+ +----------------------+
|          Simple pricing              | | Simple pricing       |
|        (Monthly | Yearly)            | | (Monthly | Yearly)   |
| [Starter ] [Pro  Popular] [Team    ] | | [Pro      Popular    |
| [$0      ] [$12         ] [$40     ] | |  $12 ...  (Choose)] |
| [- ...   ] [- ...       ] [- ...   ] | | [Starter  $0 ...    ]|
| [(Choose)] [(Choose)    ] [(Choose)] | | [Team     $40 ...   ]|
+--------------------------------------+ +----------------------+
```

- **Structure:** a centered heading and billing toggle; a row of equal-height plan cards with the button at the bottom of each.
- **Narrowing:** the cards stack and fill the width. The recommended plan may move first. Feature lists can collapse behind a "Show features" toggle.
- **Mistakes:** stacked cards that shrink to their content and center; buttons at different heights because the feature lists differ; the recommended plan marked by color alone.

## Sign-in

```
Desktop                                  Phone
+--------------------------------------+ +----------------------+
|                                      | | Logo                 |
|           [ Logo                 ]   | | Sign in              |
|           [ Sign in              ]   | | Email ______________ |
|           [ Email ______________ ]   | | Password ___________ |
|           [ Password ___________ ]   | | (Sign in...........) |
|           [ (Sign in..........)  ]   | | Forgot password?     |
|                                      | +----------------------+
+--------------------------------------+
```

- **Structure:** one narrow card (24 to 28rem) centered in the window, with the form in one column and the submit button full width.
- **Narrowing:** the card's border and shadow can drop on a phone so the form uses the full width; the gutter stays.
- **Mistakes:** vertical centering with a fixed `100vh` that hides the button under a phone's on-screen keyboard; inputs without `type="email"` and `autocomplete`.

## Landing sections

```
Desktop                                  Phone
+--------------------------------------+ +----------------------+
| Logo   Product  Docs  Pricing (Start)| | Logo            (=)  |
| Headline that says what it is        | | Headline that says   |
| One line of detail     [ Product   ] | | what it is           |
| (Start) (Docs)         [ screenshot] | | (Start)              |
| [Feature] [Feature] [Feature]        | | [ Product screenshot]|
| Call to action band          (Start) | | [Feature]            |
| Footer columns                       | | [Feature] ...        |
+--------------------------------------+ +----------------------+
```

- **Structure:** a header; a hero (text and a visual, side by side); a feature grid; a call-to-action band; a footer. Each section is a full-width band with its content in the page column.
- **Narrowing:** the hero stacks, text first. Feature grids go 3, 2, 1. Footer columns stack or become two columns.
- **Mistakes:** a hero sized to `100vh` that pushes everything below the fold; the visual shrunk to a thumbnail on phones; section padding that stays desktop-sized on a phone.
