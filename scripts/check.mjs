#!/usr/bin/env node
// Checks every skill in plugins/*/skills/: the SKILL.md frontmatter (read as strictly as a YAML
// parser reads it), that SKILL.md stays short enough to load in full, that each `references/...`
// path SKILL.md names exists, and that every relative Markdown link in the skill resolves to a
// file inside the skill's folder. It also checks that every package a plugin's .mcp.json starts
// with `npx` has an exact version, which the Claude plugin directory requires.

import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const pluginsDir = path.join(repo, "plugins");
const MAX_SKILL_LINES = 500;
/** @type {string[]} */
const errors = [];

/**
 * Every file under `dir`.
 * @param {string} dir
 * @returns {string[]}
 */
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  );
}

/**
 * The string a one-line YAML scalar holds, or null when a strict YAML parser would reject it
 * or read it as something other than a string. The Claude plugin directory blocks a skill whose
 * frontmatter does not parse, while Claude Code's own loader is lenient, so the check is stricter
 * than `claude plugin validate`.
 * @param {string} raw
 * @returns {string | null}
 */
function frontmatterValue(raw) {
  const value = raw.trimEnd();
  if (value.startsWith('"')) {
    if (!/^"(?:[^"\\]|\\.)*"$/.test(value)) return null;
    try {
      return JSON.parse(value);
    } catch {
      return null;
    }
  }
  if (value.startsWith("'")) return /^'(?:[^']|'')*'$/.test(value) ? value.slice(1, -1).replaceAll("''", "'") : null;
  if (/^[-?:,[\]{}#&*!|>%@`]/.test(value) || / #|: |:$/.test(value)) return null;
  return value;
}

const skillDirs = fs.readdirSync(pluginsDir).flatMap((plugin) => {
  const skills = path.join(pluginsDir, plugin, "skills");
  return fs.existsSync(skills) ? fs.readdirSync(skills).map((name) => ({ name, dir: path.join(skills, name) })) : [];
});
const seenNames = new Set();
for (const { name, dir } of skillDirs) {
  if (seenNames.has(name)) errors.push(`${name}: two skills have this name`);
  seenNames.add(name);
  const skillFile = path.join(dir, "SKILL.md");
  if (!fs.existsSync(skillFile)) {
    errors.push(`${name}: no SKILL.md`);
    continue;
  }
  const text = fs.readFileSync(skillFile, "utf8");
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!fm) errors.push(`${name}/SKILL.md: no frontmatter`);
  else {
    /** @type {Record<string, string>} */
    const fields = {};
    const unreadable = new Set();
    for (const line of fm[1].split("\n")) {
      const m = /^([\w-]+):[ \t]*(.*)$/.exec(line);
      if (!m) {
        errors.push(`${name}/SKILL.md: frontmatter line "${line.slice(0, 40)}" is not "key: value" on one line`);
        continue;
      }
      const value = frontmatterValue(m[2]);
      if (value === null) {
        errors.push(
          `${name}/SKILL.md: ${m[1]} is not valid YAML as written (a plain value can't hold ": " or " #", ` +
            `or start with a YAML indicator); put it in double quotes`,
        );
        unreadable.add(m[1]);
      } else fields[m[1]] = value;
    }
    if (!unreadable.has("name")) {
      if (fields.name !== name) errors.push(`${name}/SKILL.md: name "${fields.name}" must match the folder name`);
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fields.name ?? "")) errors.push(`${name}/SKILL.md: name must be kebab-case`);
    }
    if (!unreadable.has("description")) {
      if (!fields.description) errors.push(`${name}/SKILL.md: no description`);
      else if (fields.description.length > 1024) errors.push(`${name}/SKILL.md: description over 1024 characters`);
    }
  }
  const lines = text.split("\n").length;
  if (lines > MAX_SKILL_LINES) errors.push(`${name}/SKILL.md: ${lines} lines, keep it under ${MAX_SKILL_LINES}`);

  // `references/...` paths named in SKILL.md, and bare guide file names listed after "references/guides/".
  for (const m of text.matchAll(/`(references\/[^`*<>]+)`/g)) {
    if (!fs.existsSync(path.join(dir, m[1]))) errors.push(`${name}/SKILL.md: ${m[1]} does not exist`);
  }
  const guides = /in `references\/guides\/`:([^\n]*)/.exec(text);
  for (const m of guides ? guides[1].matchAll(/`([\w-]+\.md)`/g) : []) {
    if (!fs.existsSync(path.join(dir, "references/guides", m[1]))) errors.push(`${name}/SKILL.md: guide ${m[1]} does not exist`);
  }

  for (const file of walk(dir).filter((f) => f.endsWith(".md"))) {
    const body = fs.readFileSync(file, "utf8");
    // Relative links only. A skill is installed as one folder, so a link may not leave it.
    for (const m of body.matchAll(/\]\((?![a-z]+:|#|\/)([^)#\s]+)(#[^)\s]*)?\)/g)) {
      const target = path.resolve(path.dirname(file), m[1]);
      if (!fs.existsSync(target)) errors.push(`${path.relative(repo, file)}: broken link ${m[1]}`);
      else if (path.relative(dir, target).startsWith("..")) errors.push(`${path.relative(repo, file)}: ${m[1]} leaves the skill's folder`);
    }
  }
}

// Packages that a plugin's MCP servers start with npx need an exact version (`pkg@1.2.3`):
// the Claude plugin directory blocks a range, `@latest` or no version.
for (const plugin of fs.readdirSync(pluginsDir)) {
  const file = path.join(pluginsDir, plugin, ".mcp.json");
  if (!fs.existsSync(file)) continue;
  /** @type {{ mcpServers?: Record<string, { command?: string, args?: string[] }> }} */
  const config = JSON.parse(fs.readFileSync(file, "utf8"));
  for (const [server, { command, args = [] }] of Object.entries(config.mcpServers ?? {})) {
    if (command !== "npx") continue;
    const pkg = args.find((a) => !a.startsWith("-"));
    if (!pkg || !/^(@[\w.-]+\/)?[\w.-]+@\d+\.\d+\.\d+$/.test(pkg)) {
      errors.push(`plugins/${plugin}/.mcp.json: server "${server}" runs ${pkg ?? "npx"} without an exact version (node scripts/pin-mcp-version.mjs <version>)`);
    }
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("All skills pass.");
