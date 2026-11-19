# Settings

Section navigation and a column of forms. On desktop the sections sit in a sidebar; below 1024px they become a row of tabs that scrolls sideways. Same layout as the Settings pattern in the `responsive-layout` skill.

```tsx
import { Button, Card, Col, Container, Field, Grid2, NavLink, PageTitle, Row, Section, SectionTitle, Text, Title } from "@vaneui/ui";

const sections = [
  { href: "/settings/profile", label: "Profile" },
  { href: "/settings/notifications", label: "Notifications" },
  { href: "/settings/billing", label: "Billing" },
  { href: "/settings/team", label: "Team" },
];

export function SettingsPage({ current = "/settings/profile" }: { current?: string }) {
  return (
    <Section>
      <Container itemsStretch>
        <Col lg>
          <Col xs>
            <PageTitle>Settings</PageTitle>
            <Text secondary>Manage your profile, notifications and billing.</Text>
          </Col>
          <Row tabletStack itemsStretch lg>
            <Col tag="nav" aria-label="Settings sections" noGap tabletHide noShrink className="w-56">
              {sections.map((s) => (
                <NavLink key={s.href} href={s.href} active={s.href === current}>{s.label}</NavLink>
              ))}
            </Col>
            <Row tag="nav" aria-label="Settings sections" noGap tabletShow overflowXAuto borderB>
              {sections.map((s) => (
                <NavLink key={s.href} href={s.href} active={s.href === current} indicatorBottom ghost sharp wFit>{s.label}</NavLink>
              ))}
            </Row>
            <Col flex1 lg className="min-w-0 max-w-2xl">
              <Col sm>
                <Col xs>
                  <SectionTitle>Profile</SectionTitle>
                  <Text secondary>This is how other people see you.</Text>
                </Col>
                <Card tag="form" onSubmit={(e) => e.preventDefault()}>
                  <Col>
                    <Grid2>
                      <Field type="text" label="First name" name="firstName" autoComplete="given-name" />
                      <Field type="text" label="Last name" name="lastName" autoComplete="family-name" />
                    </Grid2>
                    <Field type="email" label="Email" name="email" autoComplete="email" description="We never share it." />
                    <Field textarea label="Bio" name="bio" />
                    <Row justifyEnd mobileStack itemsStretch>
                      <Button type="button" secondary mobileWFull>Cancel</Button>
                      <Button type="submit" filled mobileWFull>Save changes</Button>
                    </Row>
                  </Col>
                </Card>
              </Col>
              <Col sm>
                <SectionTitle>Danger zone</SectionTitle>
                <Card danger>
                  <Row justifyBetween mobileStack itemsStretch>
                    <Col xs>
                      <Title>Delete account</Title>
                      <Text secondary>This removes your projects and cannot be undone.</Text>
                    </Col>
                    <Button type="button" danger mobileWFull>Delete account</Button>
                  </Row>
                </Card>
              </Col>
            </Col>
          </Row>
        </Col>
      </Container>
    </Section>
  );
}
```

- **Page column:** `Section` pads, `Container itemsStretch` sets the width and lets every child fill it, and `Col` (not `Stack`) holds the blocks, so there is one inset.
- **Two navs:** the sidebar is `tabletHide`, the tab row is `tabletShow overflowXAuto`, so exactly one shows and the tabs scroll inside themselves on a phone.
- **Form width:** `max-w-2xl` keeps fields readable on wide screens; `min-w-0` lets the column shrink.
- **Field pairs:** `Grid2` puts first and last name side by side and stacks them below 768px.
- **Actions:** `Row justifyEnd mobileStack itemsStretch` with `mobileWFull` on each `Button`: right-aligned on desktop, full-width and stacked on a phone. Buttons keep their fit width unless told otherwise.
- **Forms:** every button has a `type`; `Field type="..."` renders its own input with label and help text.
