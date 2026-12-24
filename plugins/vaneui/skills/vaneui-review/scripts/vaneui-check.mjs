#!/usr/bin/env node
// Static checks for React code that uses @vaneui/ui. Prints one line per finding:
//   path:line  rule  message
//
//   node vaneui-check.mjs [files or folders...] [--json] [--strict]
//
// Folders are searched for .tsx and .jsx files (node_modules, dist, build and dot folders are
// skipped). Only components imported from @vaneui/ui are checked. Needs the `typescript` package,
// resolved from the current project first.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

/**
 * @typedef {import("typescript").Node} TsNode
 * @typedef {import("typescript").JsxElement | import("typescript").JsxSelfClosingElement} JsxEl
 * @typedef {import("typescript").JsxAttribute} JsxAttr
 * @typedef {{ file: string, line: number, rule: string, message: string }} Finding
 */

const args = process.argv.slice(2);
/** @param {string} name */
const flag = (name) => args.includes(`--${name}`);
const inputs = args.filter((a) => !a.startsWith("--"));
if (flag("help")) {
  console.log("usage: node vaneui-check.mjs [files or folders...] [--json] [--strict]");
  process.exit(0);
}

/** @returns {typeof import("typescript")} */
function loadTypeScript() {
  for (const base of [path.join(process.cwd(), "noop.js"), import.meta.url]) {
    try {
      return createRequire(base)("typescript");
    } catch {}
  }
  console.error("vaneui-check needs the typescript package. Install it in the project: npm install --save-dev typescript");
  process.exit(2);
}
const ts = loadTypeScript();
/** @type {{ components: Record<string, { defaults: string[], props: string[] }>, classes: Record<string, string> }} */
const data = JSON.parse(fs.readFileSync(new URL("./vaneui-data.json", import.meta.url), "utf8"));

const SKIP_DIRS = new Set(["node_modules", "dist", "build", "out", "coverage"]);
/**
 * @param {string} target
 * @param {string[]} files
 * @returns {string[]}
 */
function collect(target, files) {
  const stat = fs.statSync(target);
  if (stat.isFile()) {
    if (/\.(tsx|jsx)$/.test(target)) files.push(target);
    return files;
  }
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || SKIP_DIRS.has(entry.name)) continue;
    collect(path.join(target, entry.name), files);
  }
  return files;
}
const files = (inputs.length ? inputs : ["."]).flatMap((t) => collect(t, []));

// Components that pad their content by default. A Card built from parts leaves the padding to
// them, so CardHeader, CardBody and CardFooter are the padded surfaces there (Modal likewise).
/** @type {Set<string | undefined>} */
const LAYOUT_SURFACES = new Set(["Card", "Stack", "CardHeader", "CardBody", "CardFooter", "ModalHeader", "ModalBody", "ModalFooter"]);
// A renamed prop is listed under both names: the old one still works.
const CONTROL_PROPS = ["type", "textInput", "textarea", "select", "checkbox", "switch", "radioGroup", "radiogroup"];
const STACK_PROPS = ["mobileStack", "tabletStack", "laptopStack", "desktopStack"];
const ALIGN_PROPS = ["itemsStretch", "itemsStart", "itemsEnd", "itemsBaseline"];
/** @type {Set<string | undefined>} */
const FILL_KIDS = new Set(["Card", "Stack", "Col", "Section", "Grid2", "Grid3", "Grid4", "Grid5", "Grid6", "Field", "Input", "Textarea", "Select", "Table", "Alert"]);
/** @type {Set<string | undefined>} */
const INTERACTIVE = new Set(["Button", "IconButton", "NavLink", "Link", "MenuItem", "ModalCloseButton"]);
const COLOR = /^(?:[a-z-]+:)*(?:bg|text|border|ring|outline|fill|stroke|from|to|via)-(?:red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|white|black)(?:-\d{2,3})?(?:\/\d+)?$|^(?:[a-z-]+:)*(?:bg|text|border)-\[#[0-9a-fA-F]{3,8}\]$/;
const FONT_SIZE = /^text-(?:xs|sm|base|lg|xl|[2-9]xl)$|^text-\[\d/;
const SPACING_ALL = /^(?:gap|p)-(?:\d|\[)/;
// A grid template that Grid2 to Grid6 cannot express: custom or more than six columns, or rows.
const CUSTOM_GRID = /(?:^|:)grid-(?:rows-|cols-(?![1-6]$))/;

/** @type {Finding[]} */
const findings = [];
for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  if (!/@vaneui\/ui/.test(text)) continue;
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, file.endsWith(".jsx") ? ts.ScriptKind.JSX : ts.ScriptKind.TSX);
  /**
   * @param {TsNode} node
   * @param {string} rule
   * @param {string} message
   */
  const report = (node, rule, message) =>
    findings.push({ file: path.relative(process.cwd(), file) || file, line: sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1, rule, message });

  // Local name -> VaneUI component name, from `import { Button as B } from "@vaneui/ui"`.
  /** @type {Map<string, string>} */
  const vane = new Map();
  for (const st of sf.statements) {
    if (!ts.isImportDeclaration(st) || !/^["']@vaneui\/ui(\/[\w-]+)?["']$/.test(st.moduleSpecifier.getText(sf))) continue;
    const named = st.importClause?.namedBindings;
    if (named && ts.isNamedImports(named)) {
      for (const el of named.elements) vane.set(el.name.text, (el.propertyName ?? el.name).text);
    }
  }
  if (!vane.size) continue;

  /**
   * @param {TsNode} n
   * @returns {n is JsxEl}
   */
  const isElement = (n) => ts.isJsxElement(n) || ts.isJsxSelfClosingElement(n);
  /** @param {JsxEl} n */
  const opening = (n) => (ts.isJsxElement(n) ? n.openingElement : n);
  /** @param {JsxEl} n */
  const tagText = (n) => opening(n).tagName.getText(sf);
  /** @param {JsxEl} n */
  const component = (n) => vane.get(tagText(n));
  /** @param {JsxEl} n */
  const attrs = (n) => opening(n).attributes.properties.filter(ts.isJsxAttribute);
  /** @param {JsxAttr} a */
  const attrName = (a) => a.name.getText(sf);
  /**
   * @param {JsxEl} n
   * @param {string} name
   */
  const attr = (n, name) => attrs(n).find((a) => attrName(a) === name);
  /**
   * @param {JsxEl} n
   * @param {string} name
   */
  const has = (n, name) => {
    const a = attr(n, name);
    if (!a) return false;
    const init = a.initializer;
    return !(init && ts.isJsxExpression(init) && init.expression?.kind === ts.SyntaxKind.FalseKeyword);
  };
  /** @param {JsxAttr} a */
  const isTrue = (a) => !a.initializer || (ts.isJsxExpression(a.initializer) && a.initializer.expression?.kind === ts.SyntaxKind.TrueKeyword);
  /** @param {JsxEl} n */
  const hasSpread = (n) => opening(n).attributes.properties.some(ts.isJsxSpreadAttribute);
  /** @param {JsxAttr | undefined} a */
  const stringValue = (a) => (a?.initializer && ts.isStringLiteral(a.initializer) ? a.initializer.text : undefined);
  /**
   * The element the `as` prop names (`tag` is its old name, and `as` wins).
   * @param {JsxEl} n
   */
  const renders = (n) => stringValue(attr(n, "as") ?? attr(n, "tag"));
  /** @param {JsxEl} n */
  const classTokens = (n) => {
    const a = attr(n, "className");
    if (!a?.initializer) return [];
    /** @type {string[]} */
    const out = [];
    /** @param {TsNode} x */
    const visit = (x) => {
      if (ts.isStringLiteral(x) || ts.isNoSubstitutionTemplateLiteral(x)) out.push(...x.text.split(/\s+/));
      else if (ts.isTemplateExpression(x)) {
        out.push(...x.head.text.split(/\s+/));
        x.templateSpans.forEach((s) => out.push(...s.literal.text.split(/\s+/)));
      }
      ts.forEachChild(x, visit);
    };
    visit(a.initializer);
    return out.filter(Boolean);
  };
  // Child elements, including the ones returned from {list.map(...)} or a ternary.
  /** @param {JsxEl} n */
  const kids = (n) => {
    if (!ts.isJsxElement(n)) return [];
    /** @type {JsxEl[]} */
    const out = [];
    // Returns nothing: forEachChild stops at the first callback that returns a value.
    /** @param {TsNode} x */
    const visit = (x) => {
      if (isElement(x)) out.push(x);
      else if (ts.isJsxFragment(x)) x.children.forEach(visit);
      else ts.forEachChild(x, visit);
    };
    n.children.forEach(visit);
    return out;
  };
  /** @param {JsxEl} n */
  const textChildren = (n) => ts.isJsxElement(n) && n.children.some((c) => (ts.isJsxText(c) && c.text.trim()) || ts.isJsxExpression(c));
  /** @param {JsxEl} n */
  const cardHasParts = (n) => kids(n).some((k) => /^Card(Header|Body|Footer)$/.test(component(k) ?? ""));
  /** @param {JsxEl} n */
  const padded = (n) => {
    const c = component(n);
    if (!LAYOUT_SURFACES.has(c) || has(n, "noPadding")) return false;
    return !(c === "Card" && cardHasParts(n));
  };

  /**
   * @param {TsNode} node
   * @param {JsxEl[]} ancestors
   * @returns {void}
   */
  const walk = (node, ancestors) => {
    if (!isElement(node)) return ts.forEachChild(node, (c) => walk(c, ancestors));
    const name = component(node);
    const tag = tagText(node);
    const isForm = tag === "form" || renders(node) === "form";
    if (name && data.components[name]) {
      const { defaults, props } = data.components[name];

      for (const a of attrs(node)) {
        const p = attrName(a);
        if (isTrue(a) && defaults.includes(p)) report(a, "redundant-default", `<${name} ${p}>: ${p} is already the default, remove it`);
      }

      const seen = new Set();
      for (const token of classTokens(node)) {
        const prop = props.includes(data.classes[token]) ? data.classes[token] : undefined;
        let message;
        if (prop) message = `className "${token}": use the ${prop} prop`;
        else if (COLOR.test(token)) message = `className "${token}": use an appearance prop (primary, secondary, success, danger, warning, info...) instead of a color class`;
        else if (FONT_SIZE.test(token)) message = `className "${token}": use a size prop (xs, sm, md, lg, xl), which also scales padding and gap`;
        else if (SPACING_ALL.test(token)) message = `className "${token}": gap and padding follow the size prop; use xs to xl, or noGap / noPadding`;
        if (message && !seen.has(message)) {
          seen.add(message);
          report(/** @type {JsxAttr} */ (attr(node, "className")), "class-has-prop", `<${name}> ${message}`);
        }
      }

      const surface = [...ancestors].reverse().find((a) => LAYOUT_SURFACES.has(component(a)));
      if (name === "Stack" && !has(node, "noPadding") && surface && padded(surface)) {
        report(node, "double-padding", `<Stack> inside a padded <${component(surface)}> adds a second inset, so this block is narrower than its neighbours; use <Col>`);
      }

      if (name === "Row" && STACK_PROPS.some((p) => has(node, p)) && !ALIGN_PROPS.some((p) => has(node, p))
          && !classTokens(node).some((t) => /(^|:)items-/.test(t))) {
        const shrink = kids(node).filter((k) => FILL_KIDS.has(component(k)) && !has(k, "wFull") && !classTokens(k).includes("w-full"));
        if (shrink.length) {
          const which = STACK_PROPS.find((p) => has(node, p));
          report(node, "stacked-row-shrinks", `<Row ${which}> keeps itemsCenter, so its <${component(shrink[0])}> children shrink to their content and center once stacked; add itemsStretch`);
        }
      }

      if (name === "Field" && !CONTROL_PROPS.some((p) => has(node, p)) && !hasSpread(node) && !textChildren(node) && !kids(node).length) {
        report(node, "field-no-control", "<Field> with no type, control prop or child renders only its label; add type=\"text\" (or email, ...) or put the control inside");
      }

      if ((name === "IconButton" || name === "ModalCloseButton") && !["aria-label", "aria-labelledby", "title"].some((p) => has(node, p))
          && !(ts.isJsxElement(node) && node.children.some((c) => ts.isJsxText(c) && c.text.trim()))) {
        report(node, "no-name", `<${name}> has no accessible name; add aria-label`);
      }

      const hidden = has(node, "aria-hidden") && stringValue(attr(node, "aria-hidden")) !== "false";
      if ((name === "Spinner" || name === "Progress") && !hidden && !["aria-label", "aria-labelledby"].some((p) => has(node, p))) {
        report(node, "no-name", `<${name}> needs an aria-label so screen readers can announce it`);
      }

      if ((name === "Button" || name === "IconButton") && !has(node, "type") && !has(node, "href") && ancestors.some((a) => tagText(a) === "form" || renders(a) === "form")) {
        report(node, "button-type", `<${name}> inside a form has no type, so it submits the form; add type="button", or type="submit" on the one that submits`);
      }

      if (name === "Card" && has(node, "onClick") && !has(node, "href")) {
        report(node, "clickable-card", "<Card onClick> is not reachable by keyboard; give it href for navigation, or put a Button inside for an action");
      }

      const host = [...ancestors].reverse().find((a) =>
        INTERACTIVE.has(component(a)) || ["a", "button", "Link"].includes(tagText(a)) || (component(a) === "Card" && has(a, "href")));
      if (host && (INTERACTIVE.has(name) || name === "Input")) {
        report(node, "nested-interactive", `<${name}> inside <${tagText(host)}> nests one interactive element in another; use the as and href props on one element instead`);
      }
    } else if (/^(div|section|main|header|footer|nav|aside|article|ul)$/.test(tag)) {
      const tokens = classTokens(node);
      if (tokens.includes("flex") || (tokens.includes("grid") && !tokens.some((t) => CUSTOM_GRID.test(t)))) {
        report(node, "raw-layout", `<${tag} className="${tokens.slice(0, 4).join(" ")}${tokens.length > 4 ? " ..." : ""}">: use Row, Col, Stack or Grid2-6`);
      }
    }
    const next = [...ancestors, node];
    if (ts.isJsxElement(node)) {
      node.openingElement.attributes.properties.forEach((p) => walk(p, ancestors));
      node.children.forEach((c) => walk(c, next));
    } else node.attributes.properties.forEach((p) => walk(p, ancestors));
  };
  walk(sf, []);
}

findings.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
if (flag("json")) console.log(JSON.stringify(findings, null, 2));
else {
  for (const f of findings) console.log(`${f.file}:${f.line}  ${f.rule}  ${f.message}`);
  /** @type {Record<string, number>} */
  const counts = {};
  for (const f of findings) counts[f.rule] = (counts[f.rule] ?? 0) + 1;
  const summary = Object.entries(counts).map(([r, n]) => `${n} ${r}`).join(", ");
  console.log(`\n${findings.length} findings in ${files.length} files${summary ? `: ${summary}` : ""}.`);
}
if (flag("strict") && findings.length) process.exit(1);
