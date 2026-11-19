import { Button, Card, Col, Field, IconButton, Link, Row, Spinner, Stack, Text } from "@vaneui/ui";

const plans = ["Starter", "Pro"];

export function Bad() {
  return (
    <Stack>
      <Stack gap>
        <Text className="font-bold text-sm">Settings</Text>
      </Stack>
      <Card>
        <form>
          <Stack>
            <Field label="Name" />
            <Row itemsCenter>
              <Button>Cancel</Button>
              <IconButton><svg /></IconButton>
            </Row>
          </Stack>
        </form>
      </Card>
      <Row mobileStack>
        {plans.map((p) => (
          <Card key={p} onClick={() => {}}>{p}</Card>
        ))}
      </Row>
      <Button className="bg-red-500">Delete</Button>
      <Link href="/docs"><Button>Docs</Button></Link>
      <Spinner />
      <div className="flex gap-2"><Text>raw</Text></div>
    </Stack>
  );
}
