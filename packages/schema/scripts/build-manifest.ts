/**
 * Validates every structured entry and writes references/manifest/manifest.json,
 * the single index read by the studio app and the `di` CLI.
 *   node build-manifest.ts           validate + write
 *   node build-manifest.ts --check   validate + fail if the written manifest is stale
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";
import {
  ComponentContract, DirectionSpec, KnowledgeMeta, PatternContract, ReferenceEntry, SCHEMA_VERSION, type Manifest,
} from "../src/index.ts";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const problems: string[] = [];

function walk(dir: string, match: (name: string) => boolean): string[] {
  const abs = join(root, dir);
  if (!existsSync(abs)) return [];
  return readdirSync(abs, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && match(e.name) && !e.parentPath.includes("node_modules"))
    .map((e) => join(e.parentPath, e.name))
    .sort();
}
const rel = (file: string) => relative(root, file).replaceAll("\\", "/");

function parse<T>(schema: z.ZodType<T>, file: string, data: unknown): T | undefined {
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  problems.push(`${rel(file)}\n${z.prettifyError(result.error)}`);
  return undefined;
}
function loadJson<T>(schema: z.ZodType<T>, dir: string, match: (n: string) => boolean): T[] {
  return walk(dir, match).flatMap((file) => {
    try {
      return parse(schema, file, JSON.parse(readFileSync(file, "utf8"))) ?? [];
    } catch (error) {
      problems.push(`${rel(file)}: invalid JSON: ${String(error)}`);
      return [];
    }
  });
}

const references = loadJson(ReferenceEntry, "references/entries", (n) => n.endsWith(".json"));
const components = loadJson(ComponentContract, "packages/ui/src", (n) => n.endsWith(".contract.json"));
const patterns = loadJson(PatternContract, "packages/patterns/src", (n) => n.endsWith(".contract.json"));
const directions = loadJson(DirectionSpec, "design/directions", (n) => n.endsWith(".json"));

const knowledge = walk("knowledge", (n) => n.endsWith(".md") && n !== "README.md")
  .filter((f) => !rel(f).includes("/private/"))
  .flatMap((file) => {
    const match = /^---json\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(readFileSync(file, "utf8"));
    if (!match) {
      problems.push(`${rel(file)}: missing ---json frontmatter`);
      return [];
    }
    try {
      const meta = parse(KnowledgeMeta, file, JSON.parse(match[1]!));
      return meta ? [{ ...meta, path: rel(file), body: match[2]!.replaceAll("\r\n", "\n").trim() }] : [];
    } catch (error) {
      problems.push(`${rel(file)}: invalid frontmatter JSON: ${String(error)}`);
      return [];
    }
  });

// Cross-references: ids must be unique and every cited id must exist.
for (const [label, list] of Object.entries({ references, components, patterns, knowledge })) {
  const seen = new Set<string>();
  for (const { id } of list) {
    if (seen.has(id)) problems.push(`duplicate ${label} id: ${id}`);
    seen.add(id);
  }
}
const refIds = new Set(references.map((r) => r.id));
const componentIds = new Set(components.map((c) => c.id));
const libraryIds = new Set([...componentIds, ...patterns.map((p) => p.id)]);
for (const d of directions) for (const r of d.references) if (!refIds.has(r)) problems.push(`direction ${d.id} cites unknown reference ${r}`);
for (const p of patterns) {
  for (const r of p.references) if (!refIds.has(r)) problems.push(`pattern ${p.id} cites unknown reference ${r}`);
  for (const c of p.components) if (!componentIds.has(c)) problems.push(`pattern ${p.id} uses unknown component ${c}`);
}
// Layout knowledge: the brief fixes which kinds carry layout metadata and which headings they need.
const LAYOUT_HEADINGS: Partial<Record<string, string[]>> = {
  layout: ["Claim", "Concepts", "Evidence", "Examples", "Mistakes", "Apply", "Limits"],
  "layout-pattern": ["What", "Why it works", "Use when", "Avoid when", "Structure", "Responsive", "Accessibility", "Mistakes", "Alternatives", "Directions", "Evidence"],
};
for (const k of knowledge) {
  const needsLayout = k.kind === "layout-pattern";
  if (needsLayout && !k.layout) problems.push(`${k.path}: kind layout-pattern requires a layout object`);
  if (!needsLayout && k.layout) problems.push(`${k.path}: layout object is only allowed for kind layout-pattern`);
  for (const r of k.layout?.references ?? []) if (!refIds.has(r)) problems.push(`${k.path} cites unknown reference ${r}`);
  for (const l of k.layout?.library ?? []) if (!libraryIds.has(l)) problems.push(`${k.path} cites unknown component or pattern ${l}`);
  if (k.layout?.example && !existsSync(join(root, k.layout.example))) problems.push(`${k.path}: example ${k.layout.example} does not exist`);
  const wanted = LAYOUT_HEADINGS[k.kind];
  if (wanted) {
    const found = [...k.body.matchAll(/^## (.+?)\s*$/gm)].map((m) => m[1]);
    let at = 0;
    const missing = wanted.filter((h) => {
      const i = found.indexOf(h, at);
      if (i < 0) return true;
      at = i + 1;
      return false;
    });
    if (missing.length) problems.push(`${k.path}: headings missing or out of order: ${missing.join(", ")}`);
  }
}
for (const r of references) {
  if (r.provenance.redistributable && /all rights reserved|unknown/i.test(r.provenance.license))
    problems.push(`${r.id}: marked redistributable without a licence that allows it`);
  if (r.evidenceType === "concept" && r.confidence === "high") problems.push(`${r.id}: a concept cannot have high confidence`);
}

if (problems.length) {
  console.error(`${problems.length} content problem(s):\n\n${problems.join("\n\n")}`);
  process.exit(1);
}

const manifest: Manifest = { schemaVersion: SCHEMA_VERSION, references, knowledge, components, patterns, directions };
const output = `${JSON.stringify(manifest, null, 1)}\n`;
const target = join(root, "references/manifest/manifest.json");
if (process.argv.includes("--check")) {
  const current = existsSync(target) ? readFileSync(target, "utf8").replaceAll("\r\n", "\n") : "";
  if (current !== output) {
    console.error("manifest.json is stale. Run: pnpm content:build");
    process.exit(1);
  }
} else writeFileSync(target, output);
console.log(`manifest ok: ${references.length} references, ${knowledge.length} knowledge, ${components.length} components, ${patterns.length} patterns, ${directions.length} directions`);
