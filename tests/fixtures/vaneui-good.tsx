import { Badge, Button, Card, Col, Field, Grid3, IconButton, Row, Spinner, Stack, Text, Title } from "@vaneui/ui";

const plans = ["Starter", "Pro", "Team"];

export function Good({ busy }: { busy: boolean }) {
  return (
    <Stack>
      <Title>Settings</Title>
      <Card tag="form">
        <Col>
          <Field label="Name" type="text" />
          <Field label="Email" description="We never share it.">
            <input type="email" />
          </Field>
          <Row justifyEnd>
            <Button type="button" secondary>Cancel</Button>
            <Button type="submit" filled>Save</Button>
            <IconButton type="button" aria-label="More options"><svg /></IconButton>
          </Row>
        </Col>
      </Card>
      <Row mobileStack itemsStretch>
        {plans.map((p) => (
          <Card key={p} href={`/plans/${p}`}>
            <Row justifyBetween><Text fontBold>{p}</Text><Badge success>Available</Badge></Row>
          </Card>
        ))}
      </Row>
      <Grid3 tabletStack>
        <Card>One</Card>
        <Card>Two</Card>
        <Card>Three</Card>
      </Grid3>
      {busy && <Spinner aria-label="Saving" />}
    </Stack>
  );
}
