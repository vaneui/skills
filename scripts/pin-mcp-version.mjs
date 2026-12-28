#!/usr/bin/env node
// Usage: node scripts/pin-mcp-version.mjs <version>, a release of @vaneui/mcp such as 1.3.11.

import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const file = path.join(repo, "plugins/vaneui/.mcp.json");
const version = process.argv[2] ?? "";

if (!/^\d+\.\d+\.\d+$/.test(version)) {
  console.error(`Usage: node scripts/pin-mcp-version.mjs <version>: "${version}" is not a release version such as 1.3.11`);
  process.exit(1);
}

const text = fs.readFileSync(file, "utf8");
// Edit the text, not a re-serialized object, so the file keeps its layout.
const spec = /"@vaneui\/mcp(?:@[^"]*)?"/g;
const matches = text.match(spec) ?? [];
if (matches.length !== 1) {
  console.error(`${path.relative(repo, file)}: expected one @vaneui/mcp argument, found ${matches.length}`);
  process.exit(1);
}
const next = text.replace(spec, `"@vaneui/mcp@${version}"`);
JSON.parse(next);
if (next === text) {
  console.log(`@vaneui/mcp is already pinned to ${version}.`);
} else {
  fs.writeFileSync(file, next);
  console.log(`Pinned @vaneui/mcp to ${version} (was ${matches[0]}).`);
}
