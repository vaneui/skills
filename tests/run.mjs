#!/usr/bin/env node
// Runs the two checker scripts against the fixtures and compares the rules they report.
//   node tests/run.mjs            both checkers
//   node tests/run.mjs vaneui     only vaneui-check (needs typescript)
//   node tests/run.mjs ui         only ui-check (needs playwright and Chromium)

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const repo = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const only = process.argv[2];
/** @typedef {{ file: string, line: number, rule: string, message: string }} CodeFinding */

/** @param {string} name */
const fixture = (name) => path.join(repo, "tests/fixtures", name);
/**
 * Runs a checker script with `--json` and returns what it printed.
 * @param {string} script
 * @param {string[]} args
 * @returns {unknown}
 */
const run = (script, args) => JSON.parse(execFileSync(process.execPath, [path.join(repo, script), ...args, "--json"], { cwd: repo, encoding: "utf8" }));
/** @param {string[]} args */
const vaneuiCheck = (args) => /** @type {CodeFinding[]} */ (run("plugins/vaneui/skills/vaneui-review/scripts/vaneui-check.mjs", args));
/** @param {string[]} args */
const uiCheck = (args) => /** @type {{ findings: { rule: string }[] }} */ (run("plugins/vaneui-web/skills/ui-check/scripts/ui-check.mjs", args)).findings;
let failed = 0;

/**
 * @param {string} label
 * @param {string[]} actualRules
 * @param {string[]} expected
 */
function expect(label, actualRules, expected) {
  const actual = [...new Set(actualRules)].sort();
  const want = [...expected].sort();
  const ok = actual.length === want.length && actual.every((r, i) => r === want[i]);
  console.log(`${ok ? "ok  " : "FAIL"} ${label}${ok ? "" : `\n     expected: ${want.join(", ") || "(none)"}\n     actual:   ${actual.join(", ") || "(none)"}`}`);
  if (!ok) failed++;
}

if (!only || only === "vaneui") {
  expect("vaneui-check finds every rule in vaneui-bad.tsx", vaneuiCheck([fixture("vaneui-bad.tsx")]).map((f) => f.rule), [
    "redundant-default", "double-padding", "class-has-prop", "field-no-control", "button-type", "no-name",
    "stacked-row-shrinks", "clickable-card", "nested-interactive", "raw-layout",
  ]);
  expect("vaneui-check finds nothing in vaneui-good.tsx", vaneuiCheck([fixture("vaneui-good.tsx")]).map((f) => f.rule), []);
  // vaneui-lines.tsx marks each line to report with an `expect: rule` comment; nothing else may be reported.
  const lines = fs.readFileSync(fixture("vaneui-lines.tsx"), "utf8").split("\n");
  expect("vaneui-check reports exactly the marked lines of vaneui-lines.tsx", vaneuiCheck([fixture("vaneui-lines.tsx")]).map((f) => `${f.line} ${f.rule}`),
    lines.flatMap((line, i) => (/expect: ([\w-]+(?:, [\w-]+)*)/.exec(line)?.[1].split(", ") ?? []).map((rule) => `${i + 1} ${rule}`)));

  // The vaneui-layout recipes are copied as they are, so their code must pass the checker too.
  const recipes = path.join(repo, "plugins/vaneui/skills/vaneui-layout/references/recipes");
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "vaneui-recipes-"));
  for (const file of fs.readdirSync(recipes).filter((f) => f.endsWith(".md"))) {
    const code = /```tsx\n([\s\S]*?)```/.exec(fs.readFileSync(path.join(recipes, file), "utf8"));
    if (code) fs.writeFileSync(path.join(tmp, file.replace(/\.md$/, ".tsx")), code[1]);
  }
  const found = vaneuiCheck([tmp]);
  for (const f of found) console.log(`     ${path.basename(f.file)}:${f.line} ${f.rule} ${f.message}`);
  expect("vaneui-check finds nothing in the vaneui-layout recipes", found.map((f) => f.rule), []);
  fs.rmSync(tmp, { recursive: true, force: true });
}

if (!only || only === "ui") {
  /** @param {string} name */
  const out = (name) => path.join(repo, ".ui-check", name);
  expect("ui-check finds every rule in ui-check-bad.html", uiCheck([fixture("ui-check-bad.html"), "--out", out("bad")]).map((f) => f.rule), [
    "overflow", "clipped-text", "split-word", "no-label", "no-name", "tap-target", "contrast", "off-column", "uneven-edges", "focus-hidden", "console-error",
    "control-font", "font-families", "near-sizes", "near-colors", "off-grid-spacing", "uneven-gaps", "misaligned",
    "wrapped-cell", "number-align", "squeezed-icon", "no-main", "alert-on-load",
  ]);
  expect("ui-check finds nothing in ui-check-good.html", uiCheck([fixture("ui-check-good.html"), "--out", out("good")]).map((f) => f.rule), []);
}

if (failed) process.exit(1);
