#!/usr/bin/env node
// Usage: node scripts/sync-references.mjs <path to vaneui/mcp resources>. Rebuilds the skill's references.

import fs from "node:fs";
import path from "node:path";

/**
 * A row of component-props.json. `component` names the component on a page that documents several.
 * @typedef {{ component?: string, category: string, prop: string, isDefault?: boolean, isCommon?: boolean }} PropRow
 */

const SITE = "https://vaneui.com";
const ROOT_FILES = ["component-usage.md", "prop-to-tailwind-mapping.md"];
// claude.md repeats SKILL.md, and ai-assistants.md explains the MCP setup, which this skill replaces.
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
 * A link to a page the skill has no copy of becomes a vaneui.com URL.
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
 * Rows of a page with one props table come back under `undefined`.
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
// A class is reported only when the component has the prop that replaces it.
const mappedProps = new Set(Object.values(classes));
/** @type {Record<string, { defaults: string[], props: string[] }>} */
const components = {};
// A part table on another page (the Field's `Col` row) never stands in for the component's own page.
const ownNames = new Set(Object.keys(props).flatMap(jsxNames));
for (const [key, entries] of Object.entries(props).sort(([a], [b]) => a.localeCompare(b))) {
  const own = jsxNames(key);
  for (const [component, rows] of byComponent(entries)) {
    // A table named in words (`Grid2 to Grid6`) stands for the page's own components.
    const names = component && /^[A-Z]\w*$/.test(component) ? [component] : own;
    for (const name of names) {
      if (!own.includes(name) && ownNames.has(name)) continue;
      components[name] = {
        defaults: rows.filter((p) => p.isDefault).map((p) => p.prop).sort(),
        props: [...new Set(rows.map((p) => p.prop).filter((p) => mappedProps.has(p)))].sort(),
      };
    }
  }
}
fs.writeFileSync(checkerData, `${JSON.stringify({ components, classes }, null, 1)}\n`);
console.log(`Wrote ${Object.keys(components).length} components and ${Object.keys(classes).length} class mappings to ${path.relative(process.cwd(), checkerData)}`);
