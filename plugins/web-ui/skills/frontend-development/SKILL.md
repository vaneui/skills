---
name: frontend-development
description: "Use when writing or changing web UI: a page, screen, component, form, table, dashboard or app, in any framework or in plain HTML and CSS. Follows the project's design system and component library when there is one, picks a specific visual direction when there is not, then builds to a floor of semantic HTML, keyboard and screen reader access, contrast, responsive layout, loading, empty and error states, performance and clear copy, and checks the result in a browser. Based on Anthropic's frontend-design skill."
license: Apache-2.0. Complete terms in LICENSE.txt, changes in NOTICE.md
---

# Frontend development

Good frontend work is two things at once: a visual result that fits its subject, and an interface that works for every person and every screen. Most generated UI fails one of them: it looks like every other page, or it looks fine and breaks on a phone, with a keyboard or with real data. Do both.

## 1. Read the project before writing

- Find the framework, the styling approach (utility classes, CSS modules, plain CSS, CSS-in-JS), the design tokens or theme, and the component library if there is one. Find the existing page closest to what you are building and copy its structure.
- **A component library is in use:** build with its components and their props or variants. Do not restyle its components with raw CSS or utility classes. If the library has its own skill (for VaneUI, the `vaneui` skill), its rules decide how the code is written.
- **An existing product:** consistency beats novelty. Reuse its colors, type scale, spacing steps, radii and components. Introduce a new visual idea only where the request asks for one, and say so.
- **A new product, a blank page or a redesign:** choose a direction first (section 2).

## 2. Choose a direction for new UI

**Ground it in the subject.** If the request does not say what the product is, who it is for and what the screen's main job is, propose one concrete answer and state it. The subject's world (its materials, vocabulary, the way its people talk) is where specific visual choices come from. A tool for financial analysts and a game for children do not share a look. Use real content throughout, never lorem ipsum.

**Write a short plan before code:**

- Color: four to six named hex values with roles (background, surface, text, muted text, accent, danger), checked for contrast.
- Type: one family, or two clearly different ones, with roles and a scale.
- Layout: the concept in one sentence, and ASCII wireframes at desktop and phone width. Say how content aligns.
- One principle that makes this design belong to this subject.

**Review the plan against the request.** Generated design clusters around a few looks that appear whatever the subject:

1. a warm cream background with a high-contrast serif and a terracotta accent;
2. a near-black background with one acid-green or vermilion accent;
3. a broadsheet layout with hairline rules, square corners and dense columns;
4. the card kit: everything in identical rounded cards with the same soft grey shadow and gradient washes;
5. template chrome: a tracked all-caps label above every heading, meta strings joined with middle dots, an arrow on every link, monospace for small labels.

Each is right for some requests. Where the request names a look, follow it exactly. Where it leaves a choice open, do not spend it on one of these defaults: change that part of the plan and say what you changed.

**Details that give a generated page away:**

- One accented word in a headline (italic, bold or a different color), all-caps labels, and labels nobody needs.
- Numbered markers (01, 02, 03) on content that is not a sequence. Borders, dividers, numbers and labels carry meaning; use them only where they say something.
- Motion everywhere: a fade-and-rise on every section, a hover lift on every card. Use one deliberate moment at most, plus motion that shows what an action changed.
- Lines of body text over 80 characters.

**Restraint.** Put the boldness in one place and keep the rest quiet. Before you finish, remove one decoration.

## 3. Build to the floor

These hold for every screen, new or existing, and are not optional.

**Structure**
- Landmarks (`header`, `nav`, `main`, `footer`), one `h1`, headings in order. Buttons for actions, links for navigation, lists for lists, tables for tabular data.
- Spacing on the parent (`gap`), not margins on children; flat selector specificity, so section padding rules do not cancel each other.

**Keyboard and screen readers**
- Every control reachable with Tab, in reading order, and operable with Enter or Space. No positive `tabindex`.
- A visible focus style on every focusable element. Never remove an outline without a replacement.
- Dialogs move focus in, trap it, close on Escape and return focus to the control that opened them.
- Every control has a name: visible text, a `<label>`, or `aria-label` on icon-only buttons. Informative images have `alt` text; decorative ones have `alt=""`.

**Color**
- Text contrast at least 4.5:1, 3:1 for large text and for the edges of controls, in every color scheme the product has.
- State is never shown by color alone: add text, an icon or a shape.

**Forms**
- One column, labels above fields, the right `type` and `autocomplete` on each input.
- Errors next to the field, linked with `aria-describedby`, saying how to fix it. Keep what the person typed.
- Every button inside a form has a `type`; only the one that submits is `type="submit"`.

**States**
- Design loading, empty, error and success for every view that loads data. Loading placeholders take the space of the content they stand for.
- An empty state says what to do next. An error says what happened and how to fix it, without apologizing.
- Plan for long names, long translations, large numbers and many items.

**Responsive**
- One page column, rows that stack, wrap, scroll inside themselves or hide on purpose, no sideways page scroll, nothing with a fixed height that holds content. The `responsive-layout` skill covers this in full.

**Performance**
- Images have `width` and `height` (or an `aspect-ratio`), load lazily below the fold and use modern formats.
- At most two font families, preloaded, with `font-display: swap`.
- Animate only `transform` and `opacity`, and respect `prefers-reduced-motion`.
- Do not add a dependency for something a few lines of code can do.

**Copy**
- Words exist to make the interface easier to use. Name things the way people understand them, not the way the system is built: people manage notifications, not webhook config.
- A button says what happens: "Save changes", not "Submit". An action keeps its name through the flow: "Publish" leads to "Published".
- Sentence case, plain verbs, no filler, tone matched to the product and its audience.

## 4. Check it in a browser

1. Run the app and open the page. Look at it at 360, 768, 1024 and 1280px. If the `ui-check` skill is installed, run its script; it reports sideways scroll, clipped text, small tap targets, missing names, low contrast and hidden focus, and saves screenshots.
2. Tab through the page once. Try the empty, error and long-content cases.
3. Compare the result with your plan. Fix what drifted, then remove one decoration.
4. Report what you built, the choices you made and why, the widths you checked, and anything left undone.

---

Based on [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) from Anthropic's skills repository, used under the Apache License 2.0 (see `LICENSE.txt`). The direction guidance in section 2 and the copy guidance in section 3 are adapted from it; the rest is new. `NOTICE.md` lists the changes.
