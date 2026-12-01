#!/usr/bin/env node
// Opens a page in Chromium at several widths and reports what a person would see go wrong:
// horizontal overflow, clipped text, words split across lines, small tap targets, controls
// without a name, low text contrast, blocks that leave the page column, focus that cannot be
// seen, and console errors.
//
//   node ui-check.mjs <url> [--widths 390,768,1024,1280] [--out .ui-check] [--dark] [--json] [--strict]
//
// Needs Playwright with Chromium, resolved from the current project first.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const target = args.find((a, i) => !a.startsWith("--") && !(i > 0 && ["--widths", "--out"].includes(args[i - 1])));
if (!target || flag("help")) {
  console.log("usage: node ui-check.mjs <url or .html file> [--widths 390,768,1024,1280] [--out .ui-check] [--dark] [--json] [--strict]");
  process.exit(target ? 0 : 2);
}
const url = /^[a-z]+:\/\//i.test(target) ? target : pathToFileURL(path.resolve(target)).href;
const widths = option("widths", "390,768,1024,1280").split(",").map(Number).filter((w) => w > 0);
const outDir = path.resolve(option("out", ".ui-check"));
const scheme = flag("dark") ? "dark" : "light";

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

// Runs inside the page. Returns findings for one width.
function inspect({ width, touch }) {
  const findings = [];
  const vw = document.documentElement.clientWidth;
  const add = (rule, el, message) => findings.push({ rule, where: describe(el), message });

  function describe(el) {
    if (!el || el === document.documentElement) return "html";
    const parts = [];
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
        const same = [...node.parentElement.children].filter((c) => c.tagName === node.tagName);
        if (same.length > 1) part += `:nth-of-type(${same.indexOf(node) + 1})`;
      }
      parts.unshift(part);
      node = node.parentElement;
    }
    const text = (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ");
    return parts.join(" > ") + (text ? ` ("${text.slice(0, 32)}${text.length > 32 ? "…" : ""}")` : "");
  }

  const visible = (el) => {
    const s = getComputedStyle(el);
    if (s.display === "none" || s.visibility === "hidden" || Number(s.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  // Text kept only for screen readers (a 1px box, clipped) is not on screen, so the visual checks skip it.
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
    if (!(el.innerText || "").trim()) continue;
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
  const scrollBox = (el) => {
    if (el.matches(CONTROL)) return false;
    const s = getComputedStyle(el);
    return [s.overflowX, s.overflowY].some((o) => o === "auto" || o === "scroll");
  };
  const textOf = (el) => (el.innerText || el.textContent || "").trim();
  const nameOf = (el) => {
    const by = el.getAttribute("aria-labelledby");
    if (by) {
      const t = by.split(/\s+/).map((id) => document.getElementById(id)).filter(Boolean).map(textOf).join(" ").trim();
      if (t) return t;
    }
    const label = el.getAttribute("aria-label");
    if (label && label.trim()) return label.trim();
    if (el.labels && el.labels.length) {
      const t = [...el.labels].map(textOf).join(" ").trim();
      if (t) return t;
    }
    if (["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName)) {
      if (["submit", "button", "reset"].includes(el.type) && el.value) return el.value;
      return el.getAttribute("title") || "";
    }
    const imgAlt = [...el.querySelectorAll("img[alt]")].map((i) => i.alt.trim()).join(" ").trim();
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
      const rects = [el, ...(el.labels ? [...el.labels] : [])].map((n) => n.getBoundingClientRect());
      const w = Math.max(...rects.map((r) => r.width)), h = Math.max(...rects.map((r) => r.height));
      if (w < 24 || h < 24) add("tap-target", el, `${Math.round(w)}x${Math.round(h)}px, make it at least 24x24px`);
    }
  }

  // 5. Text contrast (WCAG 1.4.3), with colors resolved through a canvas so every color syntax works.
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const rgba = (color) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#000";
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  };
  const over = (top, bottom) => top.slice(0, 3).map((c, i) => c * top[3] + bottom[i] * (1 - top[3])).concat(1);
  const lum = ([r, g, b]) => {
    const f = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const backgroundOf = (el) => {
    const layers = [];
    for (let n = el; n; n = n.parentElement) {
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
    const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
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
  if (width < 768) {
    const surfaceSet = new Set();
    const isSurface = (el) => {
      const s = getComputedStyle(el);
      const bg = rgba(s.backgroundColor);
      const parentBg = el.parentElement ? rgba(getComputedStyle(el.parentElement).backgroundColor) : [0, 0, 0, 0];
      const ownBg = bg[3] > 0 && bg.join() !== parentBg.join();
      const sides = parseFloat(s.borderLeftWidth) > 0 && parseFloat(s.borderRightWidth) > 0;
      const ring = s.boxShadow && s.boxShadow !== "none";
      return ownBg || sides || ring;
    };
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
  const splitIn = new Set();
  let words = 0;
  for (let node = walker.nextNode(); node && words < 5000; node = walker.nextNode()) {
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
  return findings;
}

// Runs inside the page: a style snapshot of the focused element, its parent and pseudo-elements.
function focusLook() {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  const pick = (s) => [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.borderColor, s.backgroundColor, s.color, s.textDecorationLine].join("|");
  const look = [pick(getComputedStyle(el)), pick(getComputedStyle(el, "::before")), pick(getComputedStyle(el, "::after"))];
  if (el.parentElement) look.push(pick(getComputedStyle(el.parentElement)));
  const text = (el.innerText || el.getAttribute("aria-label") || el.getAttribute("name") || el.tagName.toLowerCase()).trim().replace(/\s+/g, " ");
  return { look: look.join("#"), where: `${el.tagName.toLowerCase()} ("${text.slice(0, 32)}")` };
}

async function focusFindings(page) {
  const findings = [];
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(focusLook);
    if (!focused) break;
    const blurred = await page.evaluate(() => {
      const el = document.activeElement;
      el.setAttribute("data-ui-check-focus", "");
      el.blur();
      return true;
    });
    if (!blurred) break;
    const rest = await page.evaluate(() => {
      const el = document.querySelector("[data-ui-check-focus]");
      const pick = (s) => [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.borderColor, s.backgroundColor, s.color, s.textDecorationLine].join("|");
      const look = [pick(getComputedStyle(el)), pick(getComputedStyle(el, "::before")), pick(getComputedStyle(el, "::after"))];
      if (el.parentElement) look.push(pick(getComputedStyle(el.parentElement)));
      el.focus({ focusVisible: true });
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
  console.error(`Chromium did not start (${error.message.split("\n")[0]}). Run: npx playwright install chromium`);
  process.exit(2);
}
fs.mkdirSync(outDir, { recursive: true });
const results = [];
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
  for (const f of await page.evaluate(inspect, { width, touch: width < 1024 })) results.push({ width, ...f });
  if (width === Math.max(...widths)) for (const f of await focusFindings(page)) results.push({ width, ...f });
  await context.close();
}
await browser.close();
for (const message of consoleErrors) results.push({ width: null, rule: "console-error", where: "console", message });

// Group the same finding across widths.
const grouped = new Map();
for (const r of results) {
  const key = `${r.rule}|${r.where}|${r.rule === "tap-target" || r.rule === "off-column" || r.rule === "uneven-edges" || r.rule === "overflow" ? "" : r.message}`;
  const g = grouped.get(key) ?? { ...r, widths: [] };
  if (r.width) g.widths.push(r.width);
  grouped.set(key, g);
}
const list = [...grouped.values()];
if (flag("json")) console.log(JSON.stringify({ url, scheme, screenshots: outDir, findings: list }, null, 2));
else {
  for (const f of list) {
    const at = f.widths.length ? `${f.widths.join(", ")}px` : "all";
    console.log(`${at.padEnd(22)} ${f.rule.padEnd(13)} ${f.where}\n${" ".repeat(37)}${f.message}`);
  }
  console.log(`\n${list.length} findings. Screenshots: ${path.relative(process.cwd(), outDir) || "."}/${widths.join(".png, ")}.png${scheme === "dark" ? " (dark)" : ""}`);
}
if (flag("strict") && list.length) process.exit(1);
