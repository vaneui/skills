The `@vaneui/ui` roadmap lists what is planned, in rough order and with no dates. Plans change. The [Changelog](https://vaneui.com/docs/reference/changelog) is the record of what shipped.

## Planned components

- **Tabs:** switch between views in the same place.
- **Drawer:** a panel that opens from a screen edge, for filters, details or navigation.
- **Toast:** a short message that reports a result without stopping the reader's work.
- **Pagination:** move through a long list or table one page at a time.
- **Combobox:** pick from many options by typing to filter them.
- **Date picker:** choose a date from a calendar.

## Planned additions to current components

- **[Alert](../components/alert.md) title and close button:** a heading for the message and a way to dismiss it, without building either by hand.
- **Required mark on [Field](../components/field.md):** show in the label that a value must be filled in.

## Recently shipped

- **Tinted [Alert](../components/alert.md),** so a message no longer looks like one more Card: [1.19.0](https://vaneui.com/docs/reference/changelog#id-1-19-0).
- **Amber warning and layered [elevation](./elevation.md),** with one gray ramp and more in `tokens.json`: [1.18.0](https://vaneui.com/docs/reference/changelog/1-18#id-1-18-0).
- **Clearer prop names** such as `as`, `prefix` and `suffix`, with the old names still working: [1.17.0](https://vaneui.com/docs/reference/changelog/1-17#id-1-17-0).
- **One scale** for padding, corners, control sizes and hover colors: [1.16.0](https://vaneui.com/docs/reference/changelog/1-16#id-1-16-0).
- **Color tokens for your own elements, `data-theme="system"` and `tokens.json`:** [1.15.0](https://vaneui.com/docs/reference/changelog/1-15#id-1-15-0).
- [**Accordion**](../components/accordion.md): [1.8.6](https://vaneui.com/docs/reference/changelog/1-8#id-1-8-6).
- [**Avatar**](../components/avatar.md), [**Breadcrumb**](../components/breadcrumb.md), [**SegmentedControl**](../components/segmented-control.md) and [**Skeleton**](../components/skeleton.md): [1.8.0](https://vaneui.com/docs/reference/changelog/1-8#id-1-8-0).

## How version numbers work

The changelog states the rule:

> The version number tells you what to expect: a patch has fixes, a minor adds props and components, and a major changes an existing prop name, default or rendered element.

A planned component therefore arrives in a minor version. Read the notes of each minor release before you update, including any upgrade steps listed there.

## Request a component or a prop

Open an issue on [GitHub](https://github.com/vaneui/vaneui/issues). Say what you are building, what you tried with the current components and what is missing. A short example of the code you would like to write helps. If an issue for the same request is already open, add your case to it.
