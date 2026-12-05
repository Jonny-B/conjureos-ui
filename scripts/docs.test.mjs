#!/usr/bin/env node
/**
 * The styling guide ships in the package (docs/STYLING.md, listed in "files").
 * Plain Node. Checks it exists, stays short enough for an AI to read every
 * session, states a version, and that every token and class it names exists in
 * the sheet, so the guide cannot drift from the CSS.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const guide = readFileSync(resolve(root, "docs", "STYLING.md"), "utf-8");
const css = readFileSync(resolve(root, "src", "tokens.css"), "utf-8") + readFileSync(resolve(root, "src", "ui.css"), "utf-8");
const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf-8"));

let failures = 0;
const ok = (cond, what) => {
  if (cond) return;
  failures++;
  console.error(`  FAIL  ${what}`);
};

const lines = guide.split("\n").length;
ok(lines <= 200, `docs/STYLING.md is ${lines} lines; keep it under 200`);
ok(/\b\d+\.\d+\.\d+\b/.test(guide.split("\n").slice(0, 5).join("\n")), "the guide states a package version near the top");
ok(pkg.files.includes("docs"), 'package.json "files" lists docs');

const deprecated = new Set(["--cui-surface", "--cui-accent-soft", "--cui-danger", "--cui-warn", "--cui-brand-gradient"]);
for (const t of new Set(guide.match(/--cui-[a-z0-9-]+/g) ?? [])) {
  if (deprecated.has(t)) continue;
  ok(css.includes(`${t}:`), `token ${t} is defined in the sheet`);
}
for (const c of new Set(guide.match(/(?<![-\w])cui-[a-z][a-z0-9_-]*[a-z0-9]/g) ?? [])) {
  if (["cui-ui", "cui-tokens"].includes(c)) continue;
  ok(css.includes(`.${c}`), `class .${c} exists in the sheet`);
}

if (failures > 0) {
  console.error(`\ndocs.test: ${failures} failure(s)`);
  process.exit(1);
}
console.log("docs.test: all passed");
