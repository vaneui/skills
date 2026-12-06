#!/usr/bin/env node
// Rebuilds plugins/vaneui/skills/vaneui/references/ from the docs corpus of the VaneUI MCP server
// (vaneui/mcp, `resources/`). That corpus is already filtered to what people who use
// VaneUI need, and its own sync keeps it on the latest stable release, so this script
// only reshapes it for a skill:
//
// - component pages go to components/, with a compact prop list appended from
//   component-props.json (`*` marks a default). A page that documents several
//   components (Menu, MenuItem and MenuLabel) has rows that name their component, and
//   gets one list for each;
// - guides go to guides/;
// - component-usage.md and prop-to-tailwind-mapping.md stay at the top level;
// - site links (/docs/...) point at the matching reference file, or at vaneui.com;
// - `tsx demo` / `tsx hide` / `tsx setup` fences become plain `tsx`;
// - the vaneui-review checker gets its data file: each component's defaults, and the
//   Tailwind classes that have a prop (scripts/vaneui-data.json in that skill), keyed by
//   the component a row names, or by the page's component when the rows name none.
//
// Usage: node scripts/sync-references.mjs <path to vaneui/mcp resources>

import fs from "node:fs";
import path from "node:path";

/**
 * A row of component-props.json. `component` names the component on a page that documents several.
 * @typedef {{ component?: string, category: string, prop: string, isDefault?: boolean, isCommon?: boolean }} PropRow
 */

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
const repo = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outDir = path.join(repo, "plugins/vaneui/skills/vaneui/references");
const checkerData = path.join(repo, "plugins/vaneui/skills/vaneui-review/scripts/vaneui-data.json");

/** @type {Record<string, PropRow[]>} */
const props = JSON.parse(fs.readFileSync(path.join(source, "component-props.json"), "utf8"));
const files = fs.readdirSync(source).filter((f) => f.endsWith(".md") && !SKIP_FILES.has(f)).sort();

/**
 * Where each corpus file lands, relative to references/.
 * @type {Map<string, string>}
 */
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
 * @param {string} text
 * @param {string} fromRel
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

/** @param {string} text */
function plainFences(text) {
  return text.replace(/^(\s*```(?:tsx|jsx))\s+(?:demo|hide|setup)\b.*$/gm, "$1");
}

/**
 * The rows of a component-props.json entry by component, in page order. Rows of a page
 * with one props table name no component, and come back under `undefined`.
 * @param {PropRow[]} entries
 */
function byComponent(entries) {
  /** @type {Map<string | undefined, PropRow[]>} */
  const tables = new Map();
  for (const p of entries) {
    let rows = tables.get(p.component);
    if (!rows) tables.set(p.component, (rows = []));
    rows.push(p);
  }
  return tables;
}

/**
 * One line per category, component-specific categories first.
 * @param {PropRow[]} entries
 */
function propLines(entries) {
  /** @type {Map<string, string[]>} */
  const groups = new Map();
  for (const p of entries) {
    const key = `${p.isCommon ? 1 : 0}\u0000${p.category}`;
    let list = groups.get(key);
    if (!list) groups.set(key, (list = []));
    list.push(`\`${p.prop}\`${p.isDefault ? "*" : ""}`);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, list]) => `- **${key.split("\u0000")[1]}**: ${list.join(", ")}`);
}

/**
 * A compact prop list, with one list for each component when the page documents several.
 * @param {PropRow[]} entries
 */
function propSection(entries) {
  const tables = [...byComponent(entries)];
  const body = tables.length === 1
    ? propLines(entries)
    : tables.flatMap(([name, rows], i) => [...(i ? [""] : []), `### ${name}`, "", ...propLines(rows)]);
  return [
    "",
    "## All props",
    "",
    tables.length === 1
      ? "Boolean props by category. `*` marks a default; pass at most one value per category."
      : `Boolean props by category, one list for each of ${tables.map(([name]) => `\`${name}\``).join(", ")}. \`*\` marks a default; pass at most one value per category.`,
    "",
    ...body,
    "",
  ].join("\n");
}

fs.rmSync(outDir, { recursive: true, force: true });
let count = 0;
for (const file of files) {
  const rel = /** @type {string} */ (placement.get(file));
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

/**
 * JSX names for a component-props.json key: `icon-button` is IconButton, `grid` is Grid2 to Grid6.
 * @param {string} key
 */
function jsxNames(key) {
  if (key === "grid") return ["Grid2", "Grid3", "Grid4", "Grid5", "Grid6"];
  if (key === "navlink") return ["NavLink"];
  return [key.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("")];
}
// `| \`prop\` | \`class\` |` rows of the mapping table, for single-token classes only.
/** @type {Record<string, string>} */
const classes = {};
const mapping = fs.readFileSync(path.join(source, "prop-to-tailwind-mapping.md"), "utf8");
for (const m of mapping.matchAll(/^\| `(\w+)` \| `([^`]+)`/gm)) {
  const [, prop, cls] = m;
  if (/[\s()[\]]/.test(cls) || classes[cls]) continue;
  classes[cls] = prop;
}
// Per component: its defaults, and which of the mapped props it takes (a class is only
// reported when the component has the prop that replaces it).
const mappedProps = new Set(Object.values(classes));
/** @type {Record<string, { defaults: string[], props: string[] }>} */
const components = {};
for (const [key, entries] of Object.entries(props).sort(([a], [b]) => a.localeCompare(b))) {
  for (const [component, rows] of byComponent(entries)) {
    for (const name of component ? [component] : jsxNames(key)) {
      components[name] = {
        defaults: rows.filter((p) => p.isDefault).map((p) => p.prop).sort(),
        props: [...new Set(rows.map((p) => p.prop).filter((p) => mappedProps.has(p)))].sort(),
      };
    }
  }
}
fs.writeFileSync(checkerData, `${JSON.stringify({ components, classes }, null, 1)}\n`);
console.log(`Wrote ${Object.keys(components).length} components and ${Object.keys(classes).length} class mappings to ${path.relative(process.cwd(), checkerData)}`);
