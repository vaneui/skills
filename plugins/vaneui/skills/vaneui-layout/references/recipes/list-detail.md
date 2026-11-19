# List and detail

A list pane and a detail pane side by side. Below 1024px they become two screens: the list, then the selected item with a back button. Same layout as the List and detail pattern in the `responsive-layout` skill.

```tsx
import { Button, Col, Input, NavLink, PageTitle, Row, Stack, Text } from "@vaneui/ui";

const messages = [
  { id: "m1", from: "Ana Diaz", subject: "Invoice for October", date: "09:12", body: "Hi, the invoice for October is attached. Let me know if anything looks off." },
  { id: "m2", from: "Lee Park", subject: "Team offsite plan", date: "Yesterday", body: "Here is the draft agenda for the offsite. Comments welcome by Friday." },
  { id: "m3", from: "Sam Ortiz", subject: "Re: API rate limits on the free plan", date: "Mon", body: "We raised the limit to 600 requests a minute for your account." },
];

export function Inbox({ selectedId }: { selectedId?: string }) {
  const selected = messages.find((m) => m.id === selectedId);
  return (
    <Row noGap itemsStretch className="min-h-dvh">
      <Col tag="nav" aria-label="Messages" noGap borderR noShrink tabletHide={!!selected} tabletWFull className="w-80">
        <Stack sm borderB>
          <Input type="search" aria-label="Search mail" placeholder="Search mail" />
        </Stack>
        <Col noGap overflowYAuto>
          {messages.map((m) => (
            <NavLink key={m.id} href={`/inbox/${m.id}`} active={m.id === selectedId} sharp>
              <Col xs flex1 className="min-w-0">
                <Row justifyBetween>
                  <Text sm fontSemibold>{m.from}</Text>
                  <Text xs secondary>{m.date}</Text>
                </Row>
                <Text sm truncate>{m.subject}</Text>
              </Col>
            </NavLink>
          ))}
        </Col>
      </Col>
      <Stack tag="main" flex1 tabletHide={!selected} className="min-w-0">
        {selected ? (
          <Col>
            <Button href="/inbox" tabletShow ghost secondary>Back to inbox</Button>
            <PageTitle>{selected.subject}</PageTitle>
            <Text secondary>From {selected.from}, {selected.date}</Text>
            <Text>{selected.body}</Text>
          </Col>
        ) : (
          <Text secondary>Select a message to read it.</Text>
        )}
      </Stack>
    </Row>
  );
}
```

- **Two screens on small widths:** the list is `tabletHide` once an item is selected and the detail is `tabletHide` while nothing is, so a phone shows one pane at a time. Boolean props take expressions.
- **List width:** `w-80 noShrink` on desktop, `tabletWFull` when it is the only pane.
- **Rows:** `NavLink` marks the selected item (`aria-current="page"`); the subject is `truncate` with `min-w-0` on its column, so long subjects end in an ellipsis instead of widening the pane.
- **Back button:** `tabletShow`, so it only appears when the list is hidden. The URL holds the selection, so a deep link opens the detail directly.
