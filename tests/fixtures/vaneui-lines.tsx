// Cases checked line by line: each line the checker must report ends with an `expect` comment
// that names its rules, and every other line must be left alone.
import { Button, Col, Menu, MenuItem } from "@vaneui/ui";

export function Lines() {
  return (
    <Col>
      {/* Menu props reach its dropdown, whose defaults are md, wFit and shadow; MenuItem has its own. */}
      <Menu sm trigger={<Button>Actions</Button>}><MenuItem>Edit</MenuItem></Menu>
      <Menu wFull noShadow trigger={<Button>More</Button>}><MenuItem>Copy</MenuItem></Menu>
      <Menu shadow wFit trigger={<Button>Other</Button>}><MenuItem>Paste</MenuItem></Menu> {/* expect: redundant-default */}
      <Menu trigger={<Button>Last</Button>}><MenuItem sm wFull>Cut</MenuItem></Menu> {/* expect: redundant-default */}
    </Col>
  );
}
