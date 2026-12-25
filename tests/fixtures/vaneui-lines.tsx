// Cases checked line by line: each line the checker must report ends with an `expect` comment
// that names its rules, and every other line must be left alone.
import { Button, Card, CardBody, Col, Field, Menu, MenuItem, ModalBody, Row, Spinner, Stack, Text } from "@vaneui/ui";

export function Lines({ busy }: { busy: boolean }) {
  return (
    <Col>
      {/* Menu props reach its dropdown, whose defaults are md, wFit and shadow; MenuItem has its own. */}
      <Menu sm trigger={<Button>Actions</Button>}><MenuItem>Edit</MenuItem></Menu>
      <Menu wFull noShadow trigger={<Button>More</Button>}><MenuItem>Copy</MenuItem></Menu>
      <Menu shadow wFit trigger={<Button>Other</Button>}><MenuItem>Paste</MenuItem></Menu> {/* expect: redundant-default */}
      <Menu trigger={<Button>Last</Button>}><MenuItem sm wFull>Cut</MenuItem></Menu> {/* expect: redundant-default */}

      {/* A spinner hidden from screen readers needs no name of its own. */}
      <Button type="button" disabled={busy}><Spinner aria-hidden="true" /> Saving</Button>
      <Button type="button" disabled={busy}><Spinner aria-hidden /> Saving</Button>
      <Spinner aria-hidden="false" /> {/* expect: no-name */}

      {/* Card and Modal parts pad their content like a Card does. */}
      <Card>
        <CardBody>
          <Stack><Text>Body</Text></Stack> {/* expect: double-padding */}
        </CardBody>
      </Card>
      <Card><CardBody noPadding><Stack><Text>Its own inset</Text></Stack></CardBody></Card>
      <Card noPadding><Stack><Text>Edge to edge</Text></Stack></Card>
      <ModalBody>
        <Stack><Text>Dialog</Text></Stack> {/* expect: double-padding */}
      </ModalBody>

      {/* A grid template that no Grid component has is fine as classes. */}
      <div className="grid grid-cols-[1fr_auto] gap-2"><Text>Name</Text><Text>Action</Text></div>
      <div className="grid md:grid-cols-12"><Text>Twelve columns</Text></div>
      <div className="grid grid-rows-2"><Text>Rows</Text></div>
      <div className="grid grid-cols-3 gap-4"><Text>Three columns</Text></div> {/* expect: raw-layout */}

      {/* Both branches of a ternary are children: the Card in the second one shrinks once stacked. */}
      <Row mobileStack> {/* expect: stacked-row-shrinks */}
        {busy ? <Text>Loading</Text> : <Card>Ready</Card>}
      </Row>

      {/* A renamed prop counts under its new name and its old one. */}
      <Card as="form"><Button>Send</Button></Card> {/* expect: button-type */}
      <Card tag="form"><Button>Send</Button></Card> {/* expect: button-type */}
      <Row laptopStack><Card>Ready</Card></Row> {/* expect: stacked-row-shrinks */}
      <Row desktopStack><Card>Ready</Card></Row> {/* expect: stacked-row-shrinks */}
      <Field label="Plan" radioGroup />
      <Field label="Plan" radiogroup />
    </Col>
  );
}
