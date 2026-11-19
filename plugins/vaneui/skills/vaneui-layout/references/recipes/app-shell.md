# App shell

A sticky header, a sidebar of `NavLink`s and the page content. Below 1024px the sidebar hides and a menu button in the header opens the same links. Same layout as the App shell pattern in the `responsive-layout` skill.

```tsx
import type { ReactNode } from "react";
import { Button, Col, IconButton, Menu, MenuItem, NavLink, PageTitle, Row, Stack, Text } from "@vaneui/ui";

const nav = [
  { href: "/", label: "Overview" },
  { href: "/projects", label: "Projects" },
  { href: "/team", label: "Team" },
  { href: "/settings", label: "Settings" },
];

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export function AppShell({ current = "/projects", children }: { current?: string; children?: ReactNode }) {
  return (
    <Col noGap className="min-h-dvh">
      <Row tag="header" justifyBetween sticky primary borderB padding className="z-10">
        <Row sm>
          <Menu trigger={<IconButton tabletShow ghost secondary aria-label="Open navigation"><MenuIcon /></IconButton>}>
            {nav.map((item) => (
              <MenuItem key={item.href} href={item.href} aria-current={item.href === current ? "page" : undefined}>
                {item.label}
              </MenuItem>
            ))}
          </Menu>
          <Text fontBold>Acme</Text>
        </Row>
        <Button ghost secondary>Help</Button>
      </Row>
      <Row noGap itemsStretch flex1>
        <Stack tag="nav" aria-label="Main" sm noGap tabletHide borderR noShrink className="w-60">
          {nav.map((item) => (
            <NavLink key={item.href} href={item.href} active={item.href === current}>
              {item.label}
            </NavLink>
          ))}
        </Stack>
        <Stack tag="main" flex1 className="min-w-0">
          <Row justifyBetween flexWrap>
            <PageTitle>Projects</PageTitle>
            <Button filled>New project</Button>
          </Row>
          {children ?? <Text secondary>Your projects appear here.</Text>}
        </Stack>
      </Row>
    </Col>
  );
}
```

- **Header:** `sticky primary` keeps it on top with a painted surface, so content does not show through. `z-10` has no prop.
- **Sidebar:** `Stack sm noGap` pads the column once; `NavLink` is `wFull` already. `noShrink` and `w-60` hold its width; `tabletHide` removes it below 1024px.
- **Phone menu:** the `IconButton` is `tabletShow`, so it appears exactly when the sidebar hides. Keep both lists built from the same array.
- **Content:** `Stack tag="main" flex1` pads the page once. `min-w-0` lets long content shrink instead of widening the page. Put `Col` (not `Stack`) inside it.
