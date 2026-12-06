#!/usr/bin/env node
// Opens a page in Chromium at several widths and reports what a person would see go wrong:
// horizontal overflow, clipped text, words split across lines, small tap targets, controls
// without a name, low text contrast, blocks that leave the page column, focus that cannot be
// seen, and console errors. It also measures design consistency (font families and sizes, colors,
// spacing, gaps and edges) and prints an inventory of the fonts, colors, radii and shadows in use.
//
//   node ui-check.mjs <url> [--widths 360,768,1024,1280] [--out .ui-check] [--dark] [--json] [--strict]
//
// Needs Playwright with Chromium, resolved from the current project first.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

/**
 * A finding from inside the page. `key` groups it across widths when its message carries counts
 * that change with the width.
 * @typedef {{ rule: string, where: string, message: string, key?: string }} PageFinding
 * @typedef {{ n: number, el: Element }} Tally How often a value is used, and the first element that uses it.
 * @typedef {{ value: string | number, uses: number }} Use
 * @typedef {{ fonts: { family: string, uses: number }[], sizes: Use[], weights: Use[], colors: { text: number, background: number, border: number, all: number }, radii: Use[], shadows: number, spacing: Use[] }} Design
 */

const args = process.argv.slice(2);
/** @param {string} name */
const flag = (name) => args.includes(`--${name}`);
/**
 * @param {string} name
 * @param {string} fallback
 */
const option = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const target = args.find((a, i) => !a.startsWith("--") && !(i > 0 && ["--widths", "--out"].includes(args[i - 1])));
if (!target || flag("help")) {
  console.log("usage: node ui-check.mjs <url or .html file> [--widths 360,768,1024,1280] [--out .ui-check] [--dark] [--json] [--strict]");
  process.exit(target ? 0 : 2);
}
const url = /^[a-z]+:\/\//i.test(target) ? target : pathToFileURL(path.resolve(target)).href;
const widths = option("widths", "360,768,1024,1280").split(",").map(Number).filter((w) => w > 0);
const outDir = path.resolve(option("out", ".ui-check"));
const scheme = flag("dark") ? "dark" : "light";

/** @returns {typeof import("playwright")} */
function loadPlaywright() {
  const bases = [path.join(process.cwd(), "noop.js"), import.meta.url];
  for (const base of bases) {
    const req = createRequire(base);
    for (const name of ["playwright", "playwright-core", "@playwright/test"]) {
      try {
        return req(name);
      } catch {}
    }
  }
  console.error(
    "ui-check needs Playwright. Install it in the project and download Chromium:\n" +
      "  npm install --save-dev playwright && npx playwright install chromium",
  );
  process.exit(2);
}

/**
 * Runs inside the page. Returns findings for one width.
 * @param {{ width: number, touch: boolean }} options
 * @returns {{ findings: PageFinding[], design: Design }}
 */
function inspect({ width, touch }) {
  /** @type {PageFinding[]} */
  const findings = [];
  const vw = document.documentElement.clientWidth;
  // `key` groups a finding across widths when its message carries counts that change with the width.
  /**
   * @param {string} rule
   * @param {Element | null} el
   * @param {string} message
   * @param {string} [key]
   */
  const add = (rule, el, message, key) => findings.push({ rule, where: el ? describe(el) : "page", message, ...(key ? { key } : {}) });

  /** @param {Element} el */
  function describe(el) {
    if (!el || el === document.documentElement) return "html";
    const parts = [];
    /** @type {Element | null} */
    let node = el;
    while (node && node.nodeType === 1 && node !== document.body && parts.length < 4) {
      let part = node.tagName.toLowerCase();
      if (node.id) {
        parts.unshift(`${part}#${node.id}`);
        break;
      }
      const testId = node.getAttribute("data-testid");
      if (testId) part += `[data-testid="${testId}"]`;
      else if (node.parentElement) {
        const tag = node.tagName;
        const same = [...node.parentElement.children].filter((c) => c.tagName === tag);
        if (same.length > 1) part += `:nth-of-type(${same.indexOf(node) + 1})`;
      }
      parts.unshift(part);
      node = node.parentElement;
    }
    const text = (/** @type {HTMLElement} */ (el).innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ");
    return parts.join(" > ") + (text ? ` ("${text.slice(0, 32)}${text.length > 32 ? "…" : ""}")` : "");
  }

  /** @param {Element} el */
  const visible = (el) => {
    const s = getComputedStyle(el);
    if (s.display === "none" || s.visibility === "hidden" || Number(s.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  // Text kept only for screen readers (a 1px box, clipped) is not on screen, so the visual checks skip it.
  /** @param {Element} el */
  const screenReaderOnly = (el) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return (r.width <= 1 && r.height <= 1) || s.clip === "rect(0px, 0px, 0px, 0px)" || s.clipPath === "inset(50%)";
  };
  const all = [...document.body.querySelectorAll("*")].filter((el) => !["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE"].includes(el.tagName));
  const hiddenRoots = all.filter(screenReaderOnly);
  const shown = all.filter((el) => visible(el) && !hiddenRoots.some((h) => h.contains(el)));

  // 1. Horizontal overflow: the page scrolls sideways.
  if (document.documentElement.scrollWidth > vw + 1) {
    /** @param {Element} el */
    const scrolls = (el) => {
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const o = getComputedStyle(p).overflowX;
        if (o === "auto" || o === "scroll" || o === "hidden" || o === "clip") return true;
      }
      return false;
    };
    const wide = shown.filter((el) => el.getBoundingClientRect().right > vw + 1 && !scrolls(el));
    const deepest = wide.filter((el) => !wide.some((o) => o !== el && el.contains(o))).slice(0, 5);
    for (const el of deepest) {
      add("overflow", el, `right edge at ${Math.round(el.getBoundingClientRect().right)}px, the window is ${vw}px wide`);
    }
    if (!deepest.length) add("overflow", document.documentElement, `the page is ${document.documentElement.scrollWidth}px wide in a ${vw}px window`);
  }

  // 2. Clipped text: text cut off by overflow hidden, without an ellipsis or a line clamp.
  for (const el of shown) {
    const s = getComputedStyle(el);
    const hidesX = ["hidden", "clip"].includes(s.overflowX);
    const hidesY = ["hidden", "clip"].includes(s.overflowY);
    if (!hidesX && !hidesY) continue;
    if (!(/** @type {HTMLElement} */ (el).innerText || "").trim()) continue;
    if (s.textOverflow === "ellipsis" || (s.webkitLineClamp && s.webkitLineClamp !== "none")) continue;
    const cutX = hidesX && el.scrollWidth > el.clientWidth + 1;
    const cutY = hidesY && el.scrollHeight > el.clientHeight + 1;
    if (cutX || cutY) add("clipped-text", el, `text is cut off ${cutX ? "on the side" : "at the bottom"}`);
  }

  // 3. Names and labels for interactive elements.
  const CONTROL = 'a[href], button, input:not([type="hidden"]), select, textarea, summary, [role="button"], [role="link"], [role="checkbox"], [role="switch"], [role="tab"], [role="menuitem"]';
  const interactive = shown.filter((el) => el.matches(`${CONTROL}, [tabindex]:not([tabindex="-1"])`));
  // A box that scrolls and has a tabindex only so the keyboard can scroll it (a code block, a wide
  // table) takes focus, but it is not something to tap.
  /** @param {Element} el */
  const scrollBox = (el) => {
    if (el.matches(CONTROL)) return false;
    const s = getComputedStyle(el);
    return [s.overflowX, s.overflowY].some((o) => o === "auto" || o === "scroll");
  };
  /** @param {Element} el */
  const textOf = (el) => (/** @type {HTMLElement} */ (el).innerText || el.textContent || "").trim();
  // The labels of a form control; other elements have none.
  /** @param {Element} el */
  const labelsOf = (el) => [.../** @type {HTMLInputElement} */ (el).labels ?? []];
  /** @param {Element} el */
  const nameOf = (el) => {
    const by = el.getAttribute("aria-labelledby");
    if (by) {
      const t = by.split(/\s+/).map((id) => document.getElementById(id)).filter((n) => n !== null).map(textOf).join(" ").trim();
      if (t) return t;
    }
    const label = el.getAttribute("aria-label");
    if (label && label.trim()) return label.trim();
    const labels = labelsOf(el);
    if (labels.length) {
      const t = labels.map(textOf).join(" ").trim();
      if (t) return t;
    }
    if (["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName)) {
      const input = /** @type {HTMLInputElement} */ (el);
      if (["submit", "button", "reset"].includes(input.type) && input.value) return input.value;
      return el.getAttribute("title") || "";
    }
    const imgAlt = [.../** @type {NodeListOf<HTMLImageElement>} */ (el.querySelectorAll("img[alt]"))].map((i) => i.alt.trim()).join(" ").trim();
    const svgTitle = [...el.querySelectorAll("svg title")].map(textOf).join(" ").trim();
    return textOf(el) || imgAlt || svgTitle || el.getAttribute("title") || "";
  };
  for (const el of interactive) {
    if (nameOf(el)) continue;
    const field = ["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName);
    if (field && el.getAttribute("placeholder")) add("no-label", el, "the field has only a placeholder; give it a label");
    else add("no-name", el, `this ${field ? "field" : "control"} has no accessible name`);
  }

  // 4. Tap targets on touch widths (WCAG 2.5.8: at least 24 by 24px).
  if (touch) {
    for (const el of interactive) {
      if (scrollBox(el)) continue;
      if (el.tagName === "A" && getComputedStyle(el).display === "inline") {
        const parentText = (el.parentElement?.innerText || "").trim();
        if (parentText.length > textOf(el).length + 1) continue; // a link inside a sentence
      }
      // A label that wraps or points at the control is part of its target.
      const rects = [el, ...labelsOf(el)].map((n) => n.getBoundingClientRect());
      const w = Math.max(...rects.map((r) => r.width)), h = Math.max(...rects.map((r) => r.height));
      if (w < 24 || h < 24) add("tap-target", el, `${Math.round(w)}x${Math.round(h)}px, make it at least 24x24px`);
    }
  }

  // 5. Text contrast (WCAG 1.4.3), with colors resolved through a canvas so every color syntax works.
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = /** @type {CanvasRenderingContext2D} */ (canvas.getContext("2d", { willReadFrequently: true }));
  /**
   * @param {string} color
   * @returns {number[]} red, green and blue from 0 to 255, and alpha from 0 to 1
   */
  const rgba = (color) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#000";
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  };
  /**
   * @param {number[]} top
   * @param {number[]} bottom
   */
  const over = (top, bottom) => top.slice(0, 3).map((c, i) => c * top[3] + bottom[i] * (1 - top[3])).concat(1);
  /** @param {number[]} rgb */
  const lum = ([r, g, b]) => {
    /** @param {number} c */
    const f = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  /** @param {Element} el */
  const backgroundOf = (el) => {
    /** @type {number[][]} */
    const layers = [];
    for (let n = /** @type {Element | null} */ (el); n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.backgroundImage !== "none") return null; // gradient or image: unknown
      if (Number(s.opacity) < 1) return null;
      const c = rgba(s.backgroundColor);
      if (c[3] > 0) layers.push(c);
      if (c[3] >= 1) break;
    }
    const canvasColor = getComputedStyle(document.documentElement).colorScheme.includes("dark") ? [18, 18, 18, 1] : [255, 255, 255, 1];
    return layers.reduceRight((acc, layer) => over(layer, acc), canvasColor);
  };
  const seen = new Set();
  for (const el of shown) {
    const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim());
    if (!ownText) continue;
    if (el.closest("[disabled], [aria-disabled='true']") || el.matches(":disabled")) continue;
    const s = getComputedStyle(el);
    const bg = backgroundOf(el);
    if (!bg) continue;
    const fg = over(rgba(s.color), bg);
    const [l1, l2] = [lum(fg), lum(bg)].sort((a, b) => b - a);
    const ratio = (l1 + 0.05) / (l2 + 0.05);
    const size = parseFloat(s.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700);
    const need = large ? 3 : 4.5;
    if (ratio < need) {
      const key = `${s.color}|${bg.join()}|${large}`;
      if (seen.has(key)) continue;
      seen.add(key);
      add("contrast", el, `contrast ${ratio.toFixed(2)}:1, needs ${need}:1 (${Math.round(size)}px text)`);
    }
  }

  // 6. Blocks that leave the page column on narrow widths: a card or panel that is inset more than
  //    its neighbours, or stacked siblings with different edges.
  /** @param {Element} el */
  const isSurface = (el) => {
    const s = getComputedStyle(el);
    const bg = rgba(s.backgroundColor);
    const parentBg = el.parentElement ? rgba(getComputedStyle(el.parentElement).backgroundColor) : [0, 0, 0, 0];
    const ownBg = bg[3] > 0 && bg.join() !== parentBg.join();
    const sides = parseFloat(s.borderLeftWidth) > 0 && parseFloat(s.borderRightWidth) > 0;
    const ring = s.boxShadow && s.boxShadow !== "none";
    return ownBg || sides || ring;
  };
  if (width < 768) {
    /** @type {Set<Element>} */
    const surfaceSet = new Set();
    for (const el of shown) {
      if (interactive.includes(el) || ["INPUT", "SELECT", "TEXTAREA", "IMG", "SVG", "CANVAS", "VIDEO", "HR"].includes(el.tagName.toUpperCase())) continue;
      const r = el.getBoundingClientRect();
      if (r.width < vw * 0.25 || r.height < 40) continue;
      if (isSurface(el)) surfaceSet.add(el);
    }
    const surfaces = [...surfaceSet];
    const topLevel = surfaces.filter((el) => !surfaces.some((o) => o !== el && o.contains(el)) && el.getBoundingClientRect().width >= vw * 0.5);
    const inset = topLevel.filter((el) => {
      const r = el.getBoundingClientRect();
      return r.left > 1 || r.right < vw - 1; // full-bleed bands are not part of the column
    });
    const count = new Map();
    for (const el of inset) {
      const r = el.getBoundingClientRect();
      const k = `${Math.round(r.left)}|${Math.round(r.right)}`;
      count.set(k, (count.get(k) || 0) + 1);
    }
    const [column] = [...count.entries()].sort((a, b) => b[1] - a[1]);
    if (column && column[1] >= 2) {
      const [cl, cr] = column[0].split("|").map(Number);
      for (const el of inset) {
        const r = el.getBoundingClientRect();
        if (Math.abs(r.left - cl) > 3 && Math.abs(r.right - cr) > 3) {
          add("off-column", el, `spans ${Math.round(r.left)} to ${Math.round(r.right)}px while the page column is ${cl} to ${cr}px`);
        }
      }
    }
    // Stacked siblings that do not fill their column (a stacked row whose items shrink to their content).
    const flagged = new Set(findings.filter((f) => f.rule === "off-column").map((f) => f.where));
    const parents = new Set(surfaces.map((el) => el.parentElement));
    for (const parent of parents) {
      if (!parent) continue;
      const kids = [...parent.children].filter((c) => visible(c) && isSurface(c) && c.getBoundingClientRect().height >= 40);
      if (kids.length < 2) continue;
      const rects = kids.map((k) => k.getBoundingClientRect());
      const order = rects.map((r, i) => i).sort((a, b) => rects[a].top - rects[b].top);
      if (!order.every((k, i) => i === 0 || rects[k].top >= rects[order[i - 1]].bottom - 1)) continue;
      const ps = getComputedStyle(parent);
      const column = parent.clientWidth - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight);
      const short = kids.filter((k, i) => rects[i].width < column - 3 && !flagged.has(describe(k)));
      if (short.length) {
        add("uneven-edges", parent, `${kids.length} stacked blocks are ${rects.map((r) => Math.round(r.width)).join(", ")}px wide in a ${Math.round(column)}px column; make them fill it`);
      }
    }
  }

  // 7. Split words: a short word or number broken across two lines because its box is too narrow
  // (a price in a stat card that wraps as "$54,92" and "0"). Long strings such as URLs may break.
  const shownSet = new Set(shown);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  // A walker made with NodeFilter.SHOW_TEXT returns text nodes only.
  /** @param {TreeWalker} w */
  const nextText = (w) => /** @type {Text | null} */ (w.nextNode());
  /** @type {Set<Element>} */
  const splitIn = new Set();
  let words = 0;
  for (let node = nextText(walker); node && words < 5000; node = nextText(walker)) {
    const el = node.parentElement;
    if (!el || !shownSet.has(el) || splitIn.has(el) || getComputedStyle(el).hyphens === "auto") continue;
    for (const m of node.data.matchAll(/\S+/g)) {
      if (m[0].length < 2 || m[0].length > 16 || /[-\u00ad\u2010-\u2014/]/.test(m[0])) continue;
      words++;
      range.setStart(node, m.index);
      range.setEnd(node, m.index + m[0].length);
      const lines = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)));
      if (lines.size > 1) {
        splitIn.add(el);
        add("split-word", el, `"${m[0]}" breaks across lines; give it more room or a smaller size at this width`);
        break;
      }
    }
  }

  // 8. Tables: a short value in a cell (an ID, a date, an amount) that wraps onto a second line, and
  //    a column of numbers aligned to the start, where digits of different lengths do not line up.
  const ltr = getComputedStyle(document.body).direction !== "rtl";
  /** @param {Node} node */
  const linesOf = (node) => {
    range.selectNodeContents(node);
    const tops = [...range.getClientRects()].filter((r) => r.width > 0).map((r) => r.top).sort((a, b) => a - b);
    let lines = 0;
    let last = -Infinity;
    for (const top of tops) {
      if (top > last + 4) {
        lines++;
        last = top;
      }
    }
    return lines;
  };
  // One finding per column: the first value that wraps, and how many more do.
  /** @param {Element} cell */
  const headerOf = (cell) => {
    const head = cell.closest("table")?.tHead;
    const header = head?.rows[head.rows.length - 1];
    const index = /** @type {HTMLTableCellElement} */ (cell).cellIndex;
    return cell.tagName === "TD" && header?.cells[index] ? header.cells[index] : null;
  };
  /** @type {Map<Element, { text: string, n: number }>} */
  const wrapped = new Map();
  for (const cell of shown.filter((el) => el.matches("td, [role=cell], [role=gridcell]"))) {
    const text = textOf(cell).replace(/\s+/g, " ");
    // A value, not a phrase: up to 20 characters and 3 words, at least a quarter of them digits.
    const digits = (text.match(/\d/g) || []).length;
    if (!text || text.length > 20 || text.split(" ").length > 3 || digits * 4 < text.replace(/ /g, "").length || splitIn.has(cell)) continue;
    const texts = [];
    const cellWalker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
    for (let n = nextText(cellWalker); n; n = nextText(cellWalker)) if (n.data.trim()) texts.push(n);
    if (!texts.some((n) => linesOf(n) > 1)) continue;
    const column = headerOf(cell) ?? cell;
    const w = wrapped.get(column) ?? { text, n: 0 };
    w.n++;
    wrapped.set(column, w);
  }
  for (const [column, w] of wrapped) {
    const where = column.matches("th") ? ` in the "${textOf(column)}" column` : "";
    add("wrapped-cell", column, `"${w.text}"${w.n > 1 ? ` and ${w.n - 1} more` : ""}${where} wrap${w.n > 1 ? "" : "s"} onto two lines; keep short values such as IDs, dates and amounts on one line`);
  }
  const NUMBER = /^[-+−(]?\s*[$€£¥₹]?\s*\d[\d,.\u00a0\u202f ]*(\s*(%|[$€£¥₹]|[A-Za-z]{1,3}))?\)?$/;
  const QUANTITY = /[$€£¥₹%.,]|\d\s*[A-Za-z]/;
  // Lengths and durations in a reference table (12px, 0.5rem, 200ms) are settings, not data to compare.
  const SETTING = /\d\s*(px|r?em|pt|ch|ex|vh|vw|fr|deg|m?s)$/i;
  for (const table of /** @type {HTMLTableElement[]} */ (shown.filter((el) => el.tagName === "TABLE"))) {
    if (!ltr) break;
    const rows = [...table.tBodies].flatMap((b) => [...b.rows]);
    if (rows.length < 2 || rows.some((r) => [...r.cells].some((c) => c.colSpan > 1 || c.rowSpan > 1))) continue;
    const header = table.tHead?.rows[table.tHead.rows.length - 1];
    const columns = Math.max(...rows.map((r) => r.cells.length));
    for (let c = 0; c < columns; c++) {
      const cells = rows.map((r) => r.cells[c]).filter((cell) => cell && cell.tagName === "TD" && !/^[-–—]?$/.test(textOf(cell)));
      const values = cells.map((cell) => textOf(cell).replace(/\s+/g, " "));
      if (values.length < 2 || !values.every((v) => NUMBER.test(v)) || values.every((v) => SETTING.test(v))) continue;
      if (!values.some((v) => QUANTITY.test(v)) && new Set(values.map((v) => v.length)).size === 1) continue; // same-length IDs or years
      const align = getComputedStyle(cells[0]).textAlign;
      if (!["start", "left", "-webkit-left", "justify", "-webkit-auto"].includes(align)) continue;
      const slack = cells.some((cell) => {
        const s = getComputedStyle(cell);
        range.selectNodeContents(cell);
        return cell.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) - range.getBoundingClientRect().width > 4;
      });
      if (!slack) continue; // the values fill the column, so the alignment cannot be seen
      const name = header?.cells[c] ? textOf(header.cells[c]) : `column ${c + 1}`;
      add("number-align", header?.cells[c] ?? cells[0], `the "${name}" column holds numbers aligned left; right-align it with tabular figures so the digits line up`);
    }
  }

  // 9. Squeezed icons: an icon drawn in a box narrower or shorter than its own shape, usually an
  //    icon in a flex row that shrank to make room for its neighbours.
  // An icon squeezed to no width at all is not in `shown`, so this walks every element.
  for (const el of all) {
    const tag = el.tagName.toLowerCase();
    if (tag !== "svg" && tag !== "img") continue;
    const r = el.getBoundingClientRect();
    const st = getComputedStyle(el);
    if (st.display === "none" || st.visibility === "hidden" || !(r.height > 0) || hiddenRoots.some((h) => h.contains(el))) continue;
    if (Math.max(r.width, r.height) > 64 || (tag === "svg" && el.parentElement?.closest("svg"))) continue;
    let ratio = 0;
    if (tag === "svg") {
      if (el.getAttribute("preserveAspectRatio") === "none") continue;
      const vb = /** @type {SVGSVGElement} */ (el).viewBox?.baseVal;
      const [w, h] = vb && vb.width && vb.height ? [vb.width, vb.height] : [parseFloat(el.getAttribute("width") ?? ""), parseFloat(el.getAttribute("height") ?? "")];
      if (w > 0 && h > 0) ratio = w / h;
    } else {
      const img = /** @type {HTMLImageElement} */ (el);
      if (img.naturalWidth && img.naturalHeight && st.objectFit === "fill") ratio = img.naturalWidth / img.naturalHeight;
    }
    const box = r.width / r.height;
    if (ratio && (box < ratio * 0.75 || box > ratio / 0.75)) {
      add("squeezed-icon", el, `drawn in a ${Math.round(r.width)}x${Math.round(r.height)}px box that does not fit its shape; stop it from shrinking (flex-shrink: 0) or give it a width and a height`);
    }
  }

  // 10. Landmarks and live regions: a page with no main landmark, and an alert that is already on
  //     the page when it loads, which screen readers read out at once and over anything else.
  if (!document.querySelector("main, [role=main]")) {
    add("no-main", null, "the page has no main landmark; put the page's own content in <main> so screen reader users can jump to it");
  }
  const ASSERTIVE = '[role="alert"], [aria-live="assertive"]';
  const alerts = [...shown, ...hiddenRoots].filter((el) => el.matches(ASSERTIVE) && textOf(el) && !el.parentElement?.closest(ASSERTIVE));
  if (alerts.length) {
    const what = alerts.length > 1 ? `${alerts.length} alerts are` : "an alert is";
    add("alert-on-load", alerts[0], `${what} on the page when it loads, so screen readers interrupt with ${alerts.length > 1 ? "them" : "it"}; a notice takes role="status" or no live region, and role="alert" is for a message that answers what the user just did`);
  }

  // 11. Design consistency: the fonts, sizes, weights, colors, radii, shadows and spacing the page
  //    really uses, and the drift a person notices: too many font families, controls left in the
  //    browser's font, sizes or colors that are almost but not quite the same, spacing off the 2px
  //    grid, uneven gaps in a repeated list, and blocks that start a few pixels off a shared edge.
  /**
   * @template K
   * @param {Map<K, Tally>} map
   * @param {K} key
   * @param {Element} el
   */
  const tally = (map, key, el) => {
    const t = map.get(key) ?? { n: 0, el };
    t.n++;
    map.set(key, t);
  };
  /**
   * @param {number} v
   * @param {number} [step]
   */
  const round = (v, step = 0.5) => Math.round(v / step) * step;
  /** @param {number} v */
  const fmt = (v) => `${Number(v.toFixed(2))}px`;
  /** @param {string} stack */
  const familyOf = (stack) =>
    stack.split(",")[0].trim().replace(/^["']|["']$/g, "")
      // Font loaders rename a face ("__Inter_a1b2c3"); show the family it stands for.
      .replace(/^_+/, "").replace(/(_Fallback)?_[0-9a-f]{5,}$/i, "").replace(/_/g, " ");
  const CONTROLS = "button, input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]), select, textarea";
  const controls = shown.filter((el) => el.matches(CONTROLS));
  /** @param {Element} el */
  const ownText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim());
  const typeEls = [...new Set([...shown.filter(ownText), ...controls])];

  // Controls do not inherit the page font: without `font: inherit` they render in the browser's
  // own (13.33px Arial in Chromium), which reads as a different typeface next to the page text.
  /** @type {Set<Element>} */
  const defaultFont = new Set();
  for (const el of controls) {
    const s = getComputedStyle(el);
    const ps = getComputedStyle(el.parentElement || document.body);
    const uaSize = Math.abs(parseFloat(s.fontSize) - 13.333) < 0.01 && Math.abs(parseFloat(ps.fontSize) - 13.333) >= 0.01;
    if (s.fontFamily !== ps.fontFamily && (uaSize || /^(Arial|monospace)$/.test(s.fontFamily))) {
      defaultFont.add(el);
      add("control-font", el, `renders in the browser's font (${familyOf(s.fontFamily)} ${fmt(parseFloat(s.fontSize))}) instead of the page's (${familyOf(ps.fontFamily)} ${fmt(parseFloat(ps.fontSize))}); set font: inherit`);
    }
  }

  /** @type {Map<string, Tally>} */
  const families = new Map();
  /** @type {Map<string | number, Tally>} */
  const weights = new Map();
  /** @type {Map<number, Tally>} */
  const sizes = new Map();
  /** @type {Map<string, Map<number, Tally>>} */
  const sizesByFamily = new Map();
  for (const el of typeEls) {
    const s = getComputedStyle(el);
    const family = familyOf(s.fontFamily);
    const size = round(parseFloat(s.fontSize), 0.01);
    tally(families, family, el);
    tally(weights, Number(s.fontWeight) || s.fontWeight, el);
    tally(sizes, size, el);
    if (defaultFont.has(el)) continue;
    let bySize = sizesByFamily.get(family);
    if (!bySize) sizesByFamily.set(family, (bySize = new Map()));
    tally(bySize, size, el);
  }
  /**
   * @template K
   * @param {Map<K, Tally>} map
   */
  const byUse = (map) => [...map.entries()].sort((a, b) => b[1].n - a[1].n);
  if (families.size > 3) {
    add("font-families", null, `${families.size} font families: ${byUse(families).map(([f, t]) => `${f} (${t.n})`).join(", ")}; most pages need 2 or 3 (text, headings, code)`);
  }
  // Two sizes of one family less than 1.5px apart look like a mistake, not a step of a scale.
  for (const [family, map] of sizesByFamily) {
    const list = [...map.entries()];
    for (const [size, t] of list) {
      const [common] = list.filter(([o, ot]) => Math.abs(o - size) > 0.01 && Math.abs(o - size) < 1.5 && ot.n > t.n).sort((a, b) => b[1].n - a[1].n);
      if (common) {
        add("near-sizes", t.el, `${family} at ${fmt(size)} (${t.n}) next to ${fmt(common[0])} (${common[1].n}): almost the same size; use one step of the scale`, `${family}|${size}|${common[0]}`);
      }
    }
  }

  // Colors in use, as text, backgrounds and borders. Two that differ by less than a person can see
  // (CIE76 delta E under 1.5) are one color typed twice, often two definitions of one palette step.
  /** @type {Map<string, Tally>} */
  const textColors = new Map();
  /** @type {Map<string, Tally>} */
  const backgrounds = new Map();
  /** @type {Map<string, Tally>} */
  const borders = new Map();
  /** @param {number[]} c */
  const hex = (c) => "#" + c.slice(0, 3).map((v) => v.toString(16).padStart(2, "0")).join("") + (c[3] < 1 ? Math.round(c[3] * 255).toString(16).padStart(2, "0") : "");
  for (const el of typeEls) tally(textColors, hex(rgba(getComputedStyle(el).color)), el);
  /** @type {Map<string | number, Tally>} */
  const radii = new Map();
  /** @type {Map<string, Tally>} */
  const shadows = new Map();
  /** @type {Map<number, Tally>} */
  const spacing = new Map();
  /** @type {Map<number, Tally>} */
  const gridSpacing = new Map();
  for (const el of shown) {
    const s = getComputedStyle(el);
    const bg = rgba(s.backgroundColor);
    if (bg[3] > 0) tally(backgrounds, hex(bg), el);
    for (const side of /** @type {const} */ (["Top", "Right", "Bottom", "Left"])) {
      if (parseFloat(s[`border${side}Width`]) > 0 && s[`border${side}Style`] !== "none" && s[`border${side}Style`] !== "hidden") {
        const c = rgba(s[`border${side}Color`]);
        if (c[3] > 0) tally(borders, hex(c), el);
      }
    }
    const r = el.getBoundingClientRect();
    const radius = parseFloat(s.borderTopLeftRadius) || parseFloat(s.borderTopRightRadius) || parseFloat(s.borderBottomLeftRadius);
    if (radius > 0 && (isSurface(el) || el.matches(CONTROLS) || el.tagName === "IMG")) {
      tally(radii, radius >= Math.min(r.width, r.height) / 2 - 0.5 ? "pill" : round(radius), el);
    }
    if (s.boxShadow !== "none") tally(shadows, s.boxShadow, el);
    // Spacing: padding, margins and gaps. Auto margins (a centered block) are not a spacing step.
    const centered = Math.abs(parseFloat(s.marginLeft) - parseFloat(s.marginRight)) < 0.5;
    for (const prop of /** @type {const} */ (["paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "marginTop", "marginRight", "marginBottom", "marginLeft", "rowGap", "columnGap"])) {
      if (prop.endsWith("Gap") && !/flex|grid/.test(s.display)) continue;
      if ((prop === "marginLeft" || prop === "marginRight") && centered) continue;
      const v = parseFloat(s[prop]);
      if (!(v > 0)) continue;
      // A value that is a simple fraction of the font size (0.5em, the browser's 0.67em heading
      // margin) is set in em on purpose, so it is kept out of the 2px grid check.
      const em = v / parseFloat(s.fontSize);
      const emBased = [8, 12].some((d) => Math.abs(em * d - Math.round(em * d)) < 0.05);
      tally(spacing, round(v, 0.01), el);
      if (!emBased) tally(gridSpacing, round(v, 0.01), el);
    }
  }
  /** @param {number[]} c */
  const lab = (c) => {
    const [r, g, b] = c.slice(0, 3).map((v, i) => v * c[3] + 255 * (1 - c[3])).map((v) => {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    const xyz = [(0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047, 0.2126 * r + 0.7152 * g + 0.0722 * b, (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883];
    const [fx, fy, fz] = xyz.map((t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116));
    return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
  };
  /** @param {string} h */
  const parseHex = (h) => {
    const v = (h.slice(1).match(/../g) ?? []).map((x) => parseInt(x, 16));
    return [v[0], v[1], v[2], v.length > 3 ? v[3] / 255 : 1];
  };
  /** @type {Map<string, Tally>} */
  const allColors = new Map();
  for (const map of [textColors, backgrounds, borders]) {
    for (const [k, t] of map) {
      const all = allColors.get(k) ?? { n: 0, el: t.el };
      all.n += t.n;
      allColors.set(k, all);
    }
  }
  const colorList = byUse(allColors);
  /** @type {{ a: string, b: string, ta: Tally, tb: Tally, dE: number }[]} */
  const nearPairs = [];
  for (let i = 0; i < colorList.length; i++) {
    for (let j = i + 1; j < colorList.length; j++) {
      const [a, ta] = colorList[i], [b, tb] = colorList[j];
      const [la, lb] = [lab(parseHex(a)), lab(parseHex(b))];
      const dE = Math.hypot(la[0] - lb[0], la[1] - lb[1], la[2] - lb[2]);
      if (dE > 0 && dE < 1.5) nearPairs.push({ a, b, ta, tb, dE });
    }
  }
  for (const p of nearPairs.slice(0, 5)) {
    add("near-colors", p.tb.el, `${p.b} (${p.tb.n}) and ${p.a} (${p.ta.n}) are almost the same color (delta E ${p.dE.toFixed(1)}); use one`, `${p.b}|${p.a}`);
  }

  // Spacing off the 2px grid (13px, 15px, 10.5px) shows up as edges and gaps that never line up.
  // Steps under 8px (the inside of a badge or a button) are too small to see.
  const offGrid = [...gridSpacing.entries()].filter(([v]) => v >= 8 && Math.abs(v - round(v, 2)) > 0.26).sort((a, b) => b[1].n - a[1].n);
  for (const [v, t] of offGrid.slice(0, 5)) add("off-grid-spacing", t.el, `uses ${fmt(v)} spacing (${t.n} times), off the 2px grid the rest of the page follows`, String(v));

  // Uneven gaps: three or more siblings of one kind (list items, or the same tag and classes) in a
  // column or a row, with gaps that differ by more than 2px.
  /** @param {Element} el */
  const inFlow = (el) => {
    const s = getComputedStyle(el);
    return !["absolute", "fixed"].includes(s.position) && !["inline", "contents"].includes(s.display) && s.transform === "none";
  };
  const parentsSeen = new Set();
  for (const el of shown) {
    const parent = el.parentElement;
    if (!parent || parentsSeen.has(parent)) continue;
    parentsSeen.add(parent);
    const kids = [...parent.children].filter((k) => shownSet.has(k) && inFlow(k));
    // List items are one kind whatever their classes; other siblings must share tag and classes.
    /** @param {Element} k */
    const sig = (k) => (k.tagName === "LI" ? "LI" : `${k.tagName}.${[...k.classList].sort().join(".")}`);
    for (let i = 0; i < kids.length;) {
      let j = i;
      while (j + 1 < kids.length && sig(kids[j + 1]) === sig(kids[i])) j++;
      const run = kids.slice(i, j + 1);
      i = j + 1;
      if (run.length < 3) continue;
      const rects = run.map((k) => k.getBoundingClientRect());
      const column = rects.every((r, k) => k === 0 || r.top >= rects[k - 1].bottom - 1);
      const row = rects.every((r, k) => k === 0 || (Math.abs(r.top - rects[k - 1].top) < 2 && r.left >= rects[k - 1].right - 1));
      if (!column && !row) continue;
      const gaps = rects.slice(1).map((r, k) => (column ? r.top - rects[k].bottom : r.left - rects[k].right));
      if (Math.max(...gaps) - Math.min(...gaps) > 2) {
        add("uneven-gaps", parent, `${run.length} ${run[0].tagName.toLowerCase()} items ${column ? "stacked" : "in a row"} with gaps of ${gaps.map((g) => Math.round(g)).join(", ")}px; make them equal`);
      }
    }
  }

  // Near-miss edges: blocks whose start edge is 2 to 4px off an edge that more blocks in the same
  // card or panel share. Text counts from where its letters start; a card, image or control from
  // its outer edge. Items that follow something on the same line (a nav item, the second card in a
  // row) are left out.
  const rtl = getComputedStyle(document.body).direction === "rtl";
  /** @param {Element} el */
  const outOfFlow = (el) => {
    for (let n = /** @type {Element | null} */ (el); n && n !== document.body; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (["absolute", "fixed", "sticky"].includes(s.position) || s.transform !== "none") return true;
    }
    return false;
  };
  /** @param {Element} el */
  const follows = (el) => {
    for (let n = /** @type {Element | null} */ (el); n && n.parentElement && n !== document.body; n = n.parentElement) {
      const r = n.getBoundingClientRect();
      for (let p = n.previousElementSibling; p; p = p.previousElementSibling) {
        if (!shownSet.has(p)) continue;
        const q = p.getBoundingClientRect();
        const before = rtl ? q.left >= r.right - 1 : q.right <= r.left + 1;
        if (before && q.bottom > r.top + 1 && q.top < r.bottom - 1) return true;
      }
    }
    return false;
  };
  /** @type {Map<Element | null, Map<number, Tally>>} */
  const edges = new Map();
  for (const el of shown) {
    const s = getComputedStyle(el);
    if (["inline", "contents", "table-cell", "table-row"].includes(s.display)) continue;
    const r = el.getBoundingClientRect();
    const media = ["IMG", "VIDEO", "CANVAS"].includes(el.tagName) || (el.tagName.toLowerCase() === "svg" && r.width >= 24);
    const box = isSurface(el) || media || el.matches(CONTROLS);
    const text = !box && ownText(el) && !["center", "right", "end", "-webkit-center"].includes(s.textAlign);
    if (!box && !text) continue;
    if (r.width < 24 || outOfFlow(el) || follows(el)) continue;
    const inset = text ? (rtl ? parseFloat(s.paddingRight) + parseFloat(s.borderRightWidth) : parseFloat(s.paddingLeft) + parseFloat(s.borderLeftWidth)) : 0;
    const edge = round(rtl ? vw - r.right + inset : r.left + inset);
    let context = el.parentElement;
    while (context && context !== document.body && !isSurface(context)) context = context.parentElement;
    let byEdge = edges.get(context);
    if (!byEdge) edges.set(context, (byEdge = new Map()));
    tally(byEdge, edge, el);
  }
  for (const group of edges.values()) {
    const edgeList = [...group.entries()];
    for (const [edge, t] of edgeList) {
      const near = edgeList.filter(([e, o]) => Math.abs(e - edge) >= 2 && Math.abs(e - edge) <= 4 && o.n >= 3 && o.n > t.n).sort((a, b) => b[1].n - a[1].n)[0];
      if (near) {
        add("misaligned", t.el, `${t.n === 1 ? "starts" : `${t.n} blocks start`} at ${fmt(edge)}, ${fmt(Math.abs(near[0] - edge))} off the ${fmt(near[0])} edge that ${near[1].n} blocks beside it share`);
      }
    }
  }

  /**
   * @template {string | number} K
   * @param {Map<K, Tally>} map
   * @param {string} [unit]
   * @returns {Use[]}
   */
  const list = (map, unit = "") => [...map.entries()].sort((a, b) => (typeof a[0] === "number" && typeof b[0] === "number" ? a[0] - b[0] : b[1].n - a[1].n)).map(([k, t]) => ({ value: typeof k === "number" ? `${Number(k.toFixed(2))}${unit}` : k, uses: t.n }));
  const design = {
    fonts: byUse(families).map(([family, t]) => ({ family, uses: t.n })),
    sizes: list(sizes, "px"),
    weights: list(weights),
    colors: { text: textColors.size, background: backgrounds.size, border: borders.size, all: allColors.size },
    radii: list(radii, "px"),
    shadows: shadows.size,
    spacing: list(spacing, "px"),
  };
  return { findings, design };
}

// Runs inside the page: a style snapshot of the focused element, its parent and pseudo-elements.
function focusLook() {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  /** @param {CSSStyleDeclaration} s */
  const pick = (s) => [s.outlineStyle === "none" ? "none" : `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`, s.boxShadow, s.borderColor, s.backgroundColor, s.color, s.textDecorationLine].join("|");
  const look = [pick(getComputedStyle(el)), pick(getComputedStyle(el, "::before")), pick(getComputedStyle(el, "::after"))];
  if (el.parentElement) look.push(pick(getComputedStyle(el.parentElement)));
  const text = (/** @type {HTMLElement} */ (el).innerText || el.getAttribute("aria-label") || el.getAttribute("name") || el.tagName.toLowerCase()).trim().replace(/\s+/g, " ");
  return { look: look.join("#"), where: `${el.tagName.toLowerCase()} ("${text.slice(0, 32)}")` };
}

/** @param {import("playwright").Page} page */
async function focusFindings(page) {
  /** @type {PageFinding[]} */
  const findings = [];
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(focusLook);
    if (!focused) break;
    const blurred = await page.evaluate(() => {
      const el = /** @type {HTMLElement} */ (document.activeElement);
      el.setAttribute("data-ui-check-focus", "");
      el.blur();
      return true;
    });
    if (!blurred) break;
    const rest = await page.evaluate(() => {
      const el = /** @type {HTMLElement} */ (document.querySelector("[data-ui-check-focus]"));
      /** @param {CSSStyleDeclaration} s */
      const pick = (s) => [s.outlineStyle === "none" ? "none" : `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`, s.boxShadow, s.borderColor, s.backgroundColor, s.color, s.textDecorationLine].join("|");
      const look = [pick(getComputedStyle(el)), pick(getComputedStyle(el, "::before")), pick(getComputedStyle(el, "::after"))];
      if (el.parentElement) look.push(pick(getComputedStyle(el.parentElement)));
      // focusVisible is newer than the DOM types TypeScript ships.
      /** @type {FocusOptions & { focusVisible?: boolean }} */
      const options = { focusVisible: true };
      el.focus(options);
      el.removeAttribute("data-ui-check-focus");
      return look.join("#");
    });
    if (rest === focused.look) findings.push({ rule: "focus-hidden", where: focused.where, message: "focusing it with the keyboard changes nothing visible" });
    if (findings.length >= 10) break;
  }
  return findings;
}

const { chromium } = loadPlaywright();
let browser;
try {
  browser = await chromium.launch();
} catch (error) {
  console.error(`Chromium did not start (${(error instanceof Error ? error.message : String(error)).split("\n")[0]}). Run: npx playwright install chromium`);
  process.exit(2);
}
fs.mkdirSync(outDir, { recursive: true });
/** @type {(PageFinding & { width: number | null })[]} */
const results = [];
/** @type {Record<number, Design>} */
const design = {};
const consoleErrors = new Set();
for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, hasTouch: width < 1024 });
  const page = await context.newPage();
  page.on("console", (m) => m.type() === "error" && consoleErrors.add(m.text().slice(0, 200)));
  page.on("pageerror", (e) => consoleErrors.add(String(e.message).slice(0, 200)));
  await page.goto(url, { waitUntil: "networkidle", timeout: 30000 }).catch(async () => {
    await page.goto(url, { waitUntil: "load", timeout: 30000 });
  });
  await page.waitForTimeout(300);
  const shot = path.join(outDir, `${width}${scheme === "dark" ? "-dark" : ""}.png`);
  await page.screenshot({ path: shot, fullPage: true });
  const measured = await page.evaluate(inspect, { width, touch: width < 1024 });
  for (const f of measured.findings) results.push({ width, ...f });
  design[width] = measured.design;
  if (width === Math.max(...widths)) for (const f of await focusFindings(page)) results.push({ width, ...f });
  await context.close();
}
await browser.close();
for (const message of consoleErrors) results.push({ width: null, rule: "console-error", where: "console", message });

// Group the same finding across widths.
/** @type {Map<string, Omit<PageFinding, "key"> & { width: number | null, widths: number[] }>} */
const grouped = new Map();
for (const r of results) {
  // Rules whose numbers change with the width are grouped by element alone, with the first message.
  const byElement = ["tap-target", "off-column", "uneven-edges", "overflow", "control-font", "uneven-gaps", "misaligned", "squeezed-icon", "wrapped-cell"].includes(r.rule);
  const key = `${r.rule}|${r.where}|${byElement ? "" : (r.key ?? r.message)}`;
  const { key: _, ...finding } = r;
  const g = grouped.get(key) ?? { ...finding, widths: [] };
  if (r.width) g.widths.push(r.width);
  grouped.set(key, g);
}
const list = [...grouped.values()];
const widest = Math.max(...widths);
if (flag("json")) console.log(JSON.stringify({ url, scheme, screenshots: outDir, findings: list, design }, null, 2));
else {
  for (const f of list) {
    const at = f.widths.length ? `${f.widths.join(", ")}px` : "all";
    console.log(`${at.padEnd(22)} ${f.rule.padEnd(17)} ${f.where}\n${" ".repeat(41)}${f.message}`);
  }
  // What the page uses, at the widest width: the numbers to compare with the design system.
  const d = design[widest];
  if (d) {
    /**
     * @param {Use[]} items
     * @param {number} [max]
     */
    const values = (items, max = 16) => items.slice(0, max).map((i) => i.value).join(", ") + (items.length > max ? `, and ${items.length - max} more` : "");
    console.log(`\nDesign at ${widest}px`);
    console.log(`  fonts     ${d.fonts.map((f) => `${f.family} (${f.uses})`).join(", ") || "none"}`);
    console.log(`  sizes     ${values(d.sizes)}`);
    console.log(`  weights   ${values(d.weights)}`);
    console.log(`  colors    ${d.colors.all} (${d.colors.text} text, ${d.colors.background} background, ${d.colors.border} border)`);
    console.log(`  radii     ${values(d.radii) || "none"}`);
    console.log(`  shadows   ${d.shadows}`);
    console.log(`  spacing   ${values(d.spacing, 20) || "none"}`);
  }
  console.log(`\n${list.length} findings. Screenshots: ${path.relative(process.cwd(), outDir) || "."}/${widths.join(".png, ")}.png${scheme === "dark" ? " (dark)" : ""}`);
}
if (flag("strict") && list.length) process.exit(1);
