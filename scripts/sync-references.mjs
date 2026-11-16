#!/usr/bin/env node
// Rebuilds plugins/vaneui/skills/vaneui/references/ from the docs corpus of the VaneUI MCP server
// (vaneui/mcp, `resources/`). That corpus is already filtered to what people who use
// VaneUI need, and its own sync keeps it on the latest stable release, so this script
// only reshapes it for a skill:
//
// - component pages go to components/, with a compact prop list appended from
//   component-props.json (`*` marks a default);
// - guides go to guides/;
// - component-usage.md and prop-to-tailwind-mapping.md stay at the top level;
// - site links (/docs/...) point at the matching reference file, or at vaneui.com;
// - `tsx demo` / `tsx hide` / `tsx setup` fences become plain `tsx`.
//
// Usage: node scripts/sync-references.mjs <path to vaneui/mcp resources>

import fs from "node:fs";
import path from "node:path";

const SITE = "https://vaneui.com";
const ROOT_FILES = ["component-usage.md", "prop-to-tailwind-mapping.md"];
// Corpus files that do not belong in the skill: the library's own CLAUDE.md sections
// repeat the rules in SKILL.md, and the AI-assistants page explains how to set up the
// MCP server, which an agent that already has this skill does not need.
const SKIP_FILES = new Set(["claude.md", "ai-assistants.md"]);

const source = process.argv[2];
if (!source) {
  console.error("Usage: node scripts/sync-references.mjs <path to vaneui/mcp resources>");
  process.exit(2);
}
const outDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../plugins/vaneui/skills/vaneui/references");

const props = JSON.parse(fs.readFileSync(path.join(source, "component-props.json"), "utf8"));
const files = fs.readdirSync(source).filter((f) => f.endsWith(".md") && !SKIP_FILES.has(f)).sort();

/** Where each corpus file lands, relative to references/. */
const placement = new Map();
for (const file of files) {
  const text = fs.readFileSync(path.join(source, file), "utf8");
  if (ROOT_FILES.includes(file)) placement.set(file, file);
  else if (/^---\n(?:[\s\S]*?\n)?componentKey:/.test(text)) placement.set(file, `components/${file}`);
  else placement.set(file, `guides/${file}`);
}

/**
 * A site link (/docs/<category>/<slug>, or ./<slug> relative to the page on the site)
 * becomes a relative link to the reference file, or a vaneui.com URL when the skill has
 * no copy of that page.
 */
function rewriteLinks(text, fromRel) {
  return text.replace(/\]\(((?:\/|\.{1,2}\/)[^)\s]*)\)/g, (match, href) => {
    const [pathname, hash = ""] = href.split("#");
    if (pathname.endsWith(".md")) return match;
    const slug = pathname.replace(/\/$/, "").split("/").pop();
    const relative = pathname.startsWith(".");
    const target = relative || pathname.startsWith("/docs/") ? placement.get(`${slug}.md`) : undefined;
    if (!target) return relative ? match : `](${SITE}${href})`;
    let rel = path.posix.relative(path.posix.dirname(fromRel), target);
    if (!rel.startsWith(".")) rel = `./${rel}`;
    return `](${rel}${hash ? `#${hash}` : ""})`;
  });
}

function plainFences(text) {
  return text.replace(/^(\s*```(?:tsx|jsx))\s+(?:demo|hide|setup)\b.*$/gm, "$1");
}

/** A compact prop list: one line per category, component-specific categories first. */
function propSection(entries) {
  const groups = new Map();
  for (const p of entries) {
    const key = `${p.isCommon ? 1 : 0}\u0000${p.category}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(`\`${p.prop}\`${p.isDefault ? "*" : ""}`);
  }
  const lines = [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, list]) => `- **${key.split("\u0000")[1]}**: ${list.join(", ")}`);
  return [
    "",
    "## All props",
    "",
    "Boolean props by category. `*` marks a default; pass at most one value per category.",
    "",
    ...lines,
    "",
  ].join("\n");
}

fs.rmSync(outDir, { recursive: true, force: true });
let count = 0;
for (const file of files) {
  const rel = placement.get(file);
  let text = fs.readFileSync(path.join(source, file), "utf8");
  text = plainFences(rewriteLinks(text, rel));
  if (rel.startsWith("components/")) {
    const key = file.replace(/\.md$/, "");
    if (props[key]) text = `${text.trimEnd()}\n${propSection(props[key])}`;
    else console.warn(`No props for ${key}`);
  }
  const dest = path.join(outDir, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, text.endsWith("\n") ? text : `${text}\n`);
  count++;
}
console.log(`Wrote ${count} files to ${path.relative(process.cwd(), outDir) || outDir}`);
