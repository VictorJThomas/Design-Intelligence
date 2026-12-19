import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

const bin = fileURLToPath(new URL("./di.ts", import.meta.url));
// Run from an unrelated folder: the CLI must never depend on the caller's directory.
const cwd = mkdtempSync(join(tmpdir(), "di-cli-"));
after(() => rmSync(cwd, { recursive: true, force: true }));
const di = (...args: string[]) => {
  const { stdout, stderr, status } = spawnSync(process.execPath, [bin, ...args], { cwd, encoding: "utf8" });
  return { stdout, stderr, status };
};
const json = (...args: string[]) => JSON.parse(di(...args, "--json").stdout);

test("search ranks the obvious record first and honours filters", () => {
  assert.equal(json("search", "button", "--type", "component")[0].id, "button");
  const production = json("search", "dashboard", "--evidence", "production-app");
  assert.ok(production.length > 0);
  assert.ok(production.every((r: { evidence: string }) => r.evidence === "production-app"));
});

test("show prints a record and suggests close matches for a wrong id", () => {
  assert.match(di("show", "linear-home").stdout, /## Do not copy/);
  const wrong = di("show", "linear");
  assert.equal(wrong.status, 1);
  assert.match(wrong.stderr, /Close matches: .*linear-home/);
});

test("recommend returns patterns, components, references and rules", () => {
  const r = json("recommend", "transactions table with filters", "--direction", "fintech");
  for (const key of ["patterns", "components", "references", "knowledge"]) assert.ok(r[key].length > 0, key);
  assert.ok(r.components.includes("table"));
});

test("recommend keeps layout entries out of knowledge and lists them separately", () => {
  const r = json("recommend", "dashboard with sidebar and metric cards");
  const isLayout = (i: { meta: string }) => /^layout(-pattern)?,/.test(i.meta);
  assert.equal(r.knowledge.length, 5);
  assert.ok(!r.knowledge.some(isLayout));
  assert.ok(r.layout.length >= 1 && r.layout.length <= 3);
  assert.ok(r.layout.every(isLayout));
  assert.ok(!r.layout.some((i: { id: string }) => i.id === "layout-rules"));
  for (const key of ["direction", "patterns", "components", "references"]) assert.ok(key in r, key);
  const text = di("recommend", "dashboard with sidebar and metric cards").stdout;
  assert.match(text, /## Rules and knowledge[\s\S]*## Layout\n/);
  assert.match(text, /Before writing layout code: di show layout-rules\.$/m);
});

test("an unknown direction or command fails with the valid options", () => {
  assert.match(di("recommend", "table", "--direction", "brutalist").stderr, /Available: .*quiet/);
  assert.equal(di("nonsense").status, 1);
});

test("tokens lists utilities, and values for one direction", () => {
  assert.match(di("tokens").stdout, /bg-canvas/);
  assert.ok(Object.keys(json("tokens", "fintech")).includes("dark"));
});

test("design-md fills every field and refuses to overwrite", () => {
  const target = join(cwd, "DESIGN.md");
  assert.equal(di("design-md", "--direction", "quiet", "--name", "Atlas", "--out", target).status, 0);
  assert.doesNotMatch(readFileSync(target, "utf8"), /\{\{/);
  writeFileSync(target, "mine");
  assert.equal(di("design-md", "--direction", "quiet", "--out", target).status, 1);
  assert.equal(readFileSync(target, "utf8"), "mine");
});

test("lint exits 1 on a hardcoded colour and 0 on token use", () => {
  writeFileSync(join(cwd, "bad.tsx"), 'export const A = () => <p className="text-[#ff0000]">x</p>;\n');
  writeFileSync(join(cwd, "good.tsx"), 'export const A = () => <p className="text-primary">x</p>;\n');
  assert.equal(di("lint", "bad.tsx").status, 1);
  assert.equal(di("lint", "good.tsx").status, 0);
});
