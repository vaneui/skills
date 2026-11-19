# Sign-in

One narrow card centered in the window, with the form in one column. Same layout as the Sign-in pattern in the `responsive-layout` skill.

```tsx
import { Button, Card, Col, Field, Link, Row, Section, Text, Title } from "@vaneui/ui";

export function SignIn() {
  return (
    <Section itemsCenter justifyCenter className="min-h-dvh">
      <Card tag="form" onSubmit={(e) => e.preventDefault()} wFull className="max-w-sm">
        <Col>
          <Col xs>
            <Text fontSemibold>Acme</Text>
            <Title tag="h1">Sign in</Title>
          </Col>
          <Field type="email" label="Email" name="email" autoComplete="email" required />
          <Field type="password" label="Password" name="password" autoComplete="current-password" required />
          <Button type="submit" filled md wFull>Sign in</Button>
          <Row justifyBetween flexWrap>
            <Link href="/forgot-password">Forgot password?</Link>
            <Link href="/signup">Create an account</Link>
          </Row>
        </Col>
      </Card>
    </Section>
  );
}
```

- **Centering:** `Section itemsCenter justifyCenter` with `min-h-dvh`. A minimum height, never a fixed one, and dynamic viewport units, so a phone's on-screen keyboard does not hide the button.
- **Width:** `wFull max-w-sm` on the card. `Section` aligns children to their content width by default, so the card needs `wFull` to fill a phone; the max width stops it on desktop. The `Section` keeps its side padding, so the card never touches the screen edge.
- **One inset:** the card pads and the `Col` inside it has none.
- **Fields:** `Field type="email"` and `type="password"` render the input with its label; `autoComplete` lets password managers fill them.
- **Submit:** the only button, `type="submit"`, full width and `md`.
