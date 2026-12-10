# Pricing

A centered heading and three plan cards of equal height with the button at the bottom of each. Below 768px the cards stack and fill the width. Same layout as the Pricing pattern in the `responsive-layout` skill.

```tsx
import { Badge, Button, Card, Col, Container, List, ListItem, PageTitle, Row, Section, Text, Title } from "@vaneui/ui";

const plans = [
  { name: "Starter", price: "$0", note: "For trying it out", features: ["1 project", "Community support"], href: "/signup?plan=starter" },
  { name: "Pro", price: "$12", note: "For one person shipping", features: ["Unlimited projects", "Custom domains", "Email support"], href: "/signup?plan=pro", popular: true },
  { name: "Team", price: "$40", note: "For teams up to 10", features: ["Everything in Pro", "Shared workspaces", "Roles and permissions", "Priority support"], href: "/signup?plan=team" },
];

export function Pricing() {
  return (
    <Section>
      <Container itemsStretch>
        <Col lg>
          <Col xs itemsCenter textCenter>
            <PageTitle lg>Pricing</PageTitle>
            <Text secondary>Start free. Upgrade when you need more.</Text>
          </Col>
          <Row mobileStack itemsStretch>
            {plans.map((p) => (
              <Card key={p.name} flex1 strongBorder={p.popular}>
                <Row justifyBetween>
                  <Title>{p.name}</Title>
                  {p.popular && <Badge filled>Most popular</Badge>}
                </Row>
                <Row xs itemsBaseline>
                  <Text xl fontBold tabularNums>{p.price}</Text>
                  <Text sm secondary>per month</Text>
                </Row>
                <Text sm secondary>{p.note}</Text>
                <Col flex1>
                  <List>
                    {p.features.map((f) => <ListItem key={f}>{f}</ListItem>)}
                  </List>
                </Col>
                <Button href={p.href} filled={p.popular} md wFull>Choose {p.name}</Button>
              </Card>
            ))}
          </Row>
        </Col>
      </Container>
    </Section>
  );
}
```

- **Equal heights:** the cards sit in a `Row itemsStretch`, so they share the tallest card's height. Inside each card the feature list's `Col flex1` takes the spare space and pushes the button to the bottom, so the buttons line up even when the lists differ.
- **Equal widths:** `flex1` on each card on desktop. `mobileStack itemsStretch` stacks them on a phone and makes each one fill the width instead of shrinking to its content.
- **Recommended plan:** a stronger border, a "Most popular" badge and the only filled button, so it does not rely on color alone.
- **Price:** `Row itemsBaseline` keeps "per month" on the price's baseline; `tabularNums` so the prices of the plans have digits of one width.
- **Button:** `wFull` because Buttons are fit width by default; `md` for a larger target. With `href` it renders a link, so it needs no `type`.
- With four plans, use `Grid4` instead of the row: it goes 4, 3, 2 columns, and on a phone add `max-mobile:grid-cols-1`.
