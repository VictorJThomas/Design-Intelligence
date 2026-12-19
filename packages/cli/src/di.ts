#!/usr/bin/env node
/**
 * di: query the Design Intelligence library from any project.
 * No dependencies and no build step, so it runs wherever Node 24+ does.
 * Output is compact on purpose: its main reader is an agent with a finite context.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
// Type-only, so the import disappears at run time.
import type { Direction, DirectionSpec, KnowledgeMeta, Manifest, ReferenceEntry } from "@di/schema";

const HELP = `di: query the Design Intelligence library

  di search <words>      Search everything. Filters: --type reference|knowledge|component|pattern
                         --pattern <id> --direction <id> --evidence <type> --limit <n>
  di show <id>           Full record for any id (reference, knowledge, component, pattern, direction)
  di direction [id]      List directions, or show one in full
  di component [id]      List components, or show one contract
  di pattern [id]        List patterns, or show one contract
  di recommend <words>   Patterns, components, references and rules for a task. Takes --direction
  di tokens [direction]  Utility classes and token names; with a direction, its values
  di design-md           Print a DESIGN.md for a project: --direction <id> [--name <project>] [--out <file>]
  di lint <path...>      Find hardcoded values that bypass the tokens
  di where               Print the library location
  di link                Record this copy as the library for all projects (~/.design-intelligence.json)

  --json                 Machine-readable output`;

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const { values: opts, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    json: { type: "boolean", default: false }, help: { type: "boolean", short: "h", default: false },
    type: { type: "string" }, pattern: { type: "string" }, direction: { type: "string" }, evidence: { type: "string" },
    limit: { type: "string", default: "8" }, name: { type: "string" }, out: { type: "string" },
  },
});
const [command, ...rest] = positionals;

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}
let cache: Manifest | undefined;
function manifest(): Manifest {
  if (cache) return cache;
  const path = join(root, "references/manifest/manifest.json");
  if (!existsSync(path)) fail("manifest.json is missing. In the library, run: pnpm content:build");
  return (cache = JSON.parse(readFileSync(path, "utf8")) as Manifest);
}

/* ---------- Search ---------- */
type Kind = "reference" | "knowledge" | "component" | "pattern" | "direction";
interface Item { kind: Kind; id: string; title: string; summary: string; meta: string; patterns: string[]; directions: string[]; evidence?: string; knowledgeKind?: string; text: string }

function index(): Item[] {
  const m = manifest();
  return [
    ...m.references.map((r): Item => ({
      kind: "reference", id: r.id, title: r.name, summary: r.summary, patterns: r.patterns, directions: r.directions, evidence: r.evidenceType,
      meta: `${r.evidenceType}, ${r.confidence} confidence`,
      text: [r.source, r.productCategory, ...r.tags, ...r.principles, ...r.implementation, ...Object.values(r.visual)].join(" "),
    })),
    ...m.knowledge.map((k): Item => ({
      kind: "knowledge", id: k.id, title: k.title, summary: k.summary, patterns: k.patterns, directions: k.directions, knowledgeKind: k.kind,
      meta: `${k.kind}, ${k.horizon}${k.stance === "n/a" ? "" : `, ${k.stance}`}, ${k.confidence} confidence`, text: k.layout ? `${k.layout.category} ${k.layout.models.join(" ")} ${k.body}` : k.body,
    })),
    ...m.components.map((c): Item => ({
      kind: "component", id: c.id, title: c.name, summary: c.summary, patterns: c.patterns, directions: [], meta: c.status,
      text: [...c.useWhen, ...c.avoidWhen, ...c.props.map((p) => p.name)].join(" "),
    })),
    ...m.patterns.map((p): Item => ({
      kind: "pattern", id: p.id, title: p.name, summary: p.purpose, patterns: [p.pattern], directions: Object.keys(p.directions), meta: p.pattern,
      text: [...p.useWhen, ...p.composition, ...p.interaction, ...p.components].join(" "),
    })),
    ...m.directions.map((d): Item => ({
      kind: "direction", id: d.id, title: d.name, summary: d.philosophy, patterns: d.recommendedPatterns, directions: [d.id], meta: "direction",
      text: [...d.useCases, ...d.antiPatterns].join(" "),
    })),
  ];
}

const STOP = new Set(["a", "an", "the", "for", "of", "to", "in", "on", "with", "and", "or", "is", "that", "my", "our", "page", "build", "create", "make", "new", "ui", "app"]);
/** Crude stemming: enough to match "tables" with "table" and "filtering" with "filter". */
const stem = (w: string) => w.replace(/(?:ing|ies|es|s)$/, "");
const words = (s: string) => s.toLowerCase().match(/[a-z0-9]+/g) ?? [];

function search(query: string, filters: Partial<Record<"type" | "pattern" | "direction" | "evidence", string | undefined>>, limit: number, keep: (i: Item) => boolean = () => true): Item[] {
  const terms = words(query).filter((w) => !STOP.has(w)).map(stem);
  const count = (text: string, term: string) => words(text).filter((w) => stem(w) === term).length;
  return index()
    .filter(keep)
    .filter((i) => (!filters.type || i.kind === filters.type) && (!filters.pattern || i.patterns.includes(filters.pattern)) && (!filters.evidence || i.evidence === filters.evidence))
    // Components carry no direction because they work in all of them.
    .filter((i) => !filters.direction || i.directions.length === 0 || i.directions.includes(filters.direction))
    .map((item) => {
      const scores = terms.map((t) => 6 * Math.min(1, count(`${item.id} ${item.title}`, t)) + 4 * Math.min(1, count(item.patterns.join(" "), t)) + 2 * Math.min(2, count(item.summary, t)) + Math.min(3, count(item.text, t)));
      const matched = scores.filter(Boolean).length;
      // "button" must find Button before Icon Button.
      const exact = words(item.title).map(stem).join(" ") === terms.join(" ") ? 10 : 0;
      // Coverage matters more than repetition: an item matching every term beats one that repeats a single term.
      return { item, score: terms.length === 0 ? 1 : (scores.reduce((a, b) => a + b, 0) + exact) * (matched / terms.length) };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.item);
}

/* ---------- Printing ---------- */
const out = (data: unknown, text: () => string) => console.log(opts.json ? JSON.stringify(data, null, 2) : text());
const list = (items: readonly string[]) => items.map((i) => `- ${i}`).join("\n");
const line = (i: Item) => `[${i.kind}] ${i.id}: ${i.title} (${i.meta})\n    ${i.summary}`;

function printReference(r: ReferenceEntry): string {
  return `# ${r.name} (${r.id})
${r.url}
Evidence: ${r.evidenceType}, ${r.confidence} confidence, captured ${r.captureDate}. Directions: ${r.directions.join(", ") || "none"}. Patterns: ${r.patterns.join(", ")}.

${r.summary}

## Visual
${Object.entries(r.visual).map(([k, v]) => `- ${k}: ${v}`).join("\n")}

## Measured from the live DOM
${r.measured.map((m) => `- ${m.target} ${m.property}: ${m.value}`).join("\n") || "none"}

## Interaction
Observed:
${list(r.interaction.observed) || "- nothing"}
Not observed:
${list(r.interaction.notObserved) || "- nothing listed"}

## Responsive (${r.responsive.evidence})
${r.responsive.notes}

## Accessibility
${list(r.accessibility)}

## Principles
${list(r.principles)}

## How to implement
${list(r.implementation)}

## Do not copy
${list(r.doNotCopy)}

## Limits
${list(r.limitations)}`;
}
function printDirection(d: DirectionSpec): string {
  return `# ${d.name} (data-direction="${d.id}")
${d.philosophy}

Use for: ${d.useCases.join("; ")}.
Not for: ${d.notFor.join("; ")}.

## Type
Sans ${d.typography.sans}. Display ${d.typography.display}. Mono ${d.typography.mono}.
${list(d.typography.rules)}

## Colour
Neutral: ${d.color.neutral}. Accent: ${d.color.accent}.
${list(d.color.rules)}

## Surface and density
Radius ${d.surface.radius}. Elevation ${d.surface.elevation}. Density: ${d.density}
${list(d.surface.rules)}

## Motion
Fast ${d.motion.fast}, base ${d.motion.base}.
${list(d.motion.rules)}

## Adapting components
${Object.entries(d.adaptation).map(([k, v]) => `- ${k}: ${v}`).join("\n")}

Recommended patterns: ${d.recommendedPatterns.join(", ")}.
References: ${d.references.join(", ")}.

## Anti-patterns
${list(d.antiPatterns)}`;
}
/** Contracts are already structured; a readable key/value dump keeps every field without a template per type. */
function printRecord(value: unknown, depth = 0): string {
  const pad = "  ".repeat(depth);
  if (Array.isArray(value)) return value.map((v) => (v && typeof v === "object" ? `${pad}- ${Object.entries(v).filter(([, x]) => x !== null).map(([k, x]) => `${k}: ${String(x)}`).join(", ")}` : `${pad}- ${String(v)}`)).join("\n");
  if (value && typeof value === "object") return Object.entries(value).map(([k, v]) => (v && typeof v === "object" ? `${pad}${k}:\n${printRecord(v, depth + 1)}` : `${pad}${k}: ${String(v)}`)).join("\n");
  return pad + String(value);
}
function printKnowledge(k: KnowledgeMeta & { body: string }): string {
  return `# ${k.title} (${k.id})
${k.kind}, ${k.horizon}, stance: ${k.stance}, ${k.confidence} confidence, updated ${k.updated}${k.layout ? `\nlayout: ${k.layout.category}; models ${k.layout.models.join(", ")}; responsive ${k.layout.responsive.join(", ") || "none"}; library ${k.layout.library.join(", ") || "none"}; references ${k.layout.references.join(", ") || "none"}; example ${k.layout.example ?? "none"}` : ""}

${k.body}

Sources:
${list(k.sources.map((s) => `${s.label} (${s.tier}) ${s.url}`))}`;
}

function show(id: string): void {
  const m = manifest();
  const direction = m.directions.find((d) => d.id === id);
  if (direction) return out(direction, () => printDirection(direction));
  const contract = m.patterns.find((p) => p.id === id) ?? m.components.find((c) => c.id === id);
  if (contract) return out(contract, () => printRecord(contract));
  const reference = m.references.find((r) => r.id === id);
  if (reference) return out(reference, () => printReference(reference));
  const knowledge = m.knowledge.find((k) => k.id === id);
  if (knowledge) return out(knowledge, () => printKnowledge(knowledge));
  // Ids that start with, then contain, the typed text come first (shortest id, then alphabetical), then the text search.
  const typed = id.toLowerCase();
  const byId = (test: (other: string) => boolean) => index().map((i) => i.id).filter((other) => test(other.toLowerCase())).sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0));
  const near = [...new Set([...byId((o) => o.startsWith(typed)), ...byId((o) => o.includes(typed)), ...search(id, {}, 5).map((i) => i.id)])].slice(0, 5);
  fail(`No record "${id}".${near.length ? ` Close matches: ${near.join(", ")}` : ""}`);
}
function listOrShow(kind: "component" | "pattern" | "direction", id: string | undefined): void {
  if (!id) {
    const items = index().filter((i) => i.kind === kind);
    return out(items.map(({ text: _text, ...item }) => item), () => items.map((i) => `${i.id}: ${i.summary}`).join("\n"));
  }
  const m = manifest();
  const pool: { id: string }[] = { component: m.components, pattern: m.patterns, direction: m.directions }[kind];
  if (!pool.some((x) => x.id === id)) fail(`No ${kind} "${id}". Available: ${pool.map((x) => x.id).join(", ")}`);
  const found = pool.find((x) => x.id === id)!;
  out(found, () => (kind === "direction" ? printDirection(found as DirectionSpec) : printRecord(found)));
}

/* ---------- Commands ---------- */
function recommend(query: string): void {
  const m = manifest();
  const { direction } = opts;
  if (direction && !m.directions.some((d) => d.id === direction)) fail(`Unknown direction "${direction}". Available: ${m.directions.map((d) => d.id).join(", ")}`);
  const pick = (type: Kind, limit: number, keep?: (i: Item) => boolean) => search(query, { type, direction }, limit, keep);
  // Layout entries would crowd out UX, accessibility and principle entries, so they get their own list. layout-rules is always pointed to below.
  const isLayout = (i: Item) => i.knowledgeKind === "layout" || i.knowledgeKind === "layout-pattern";
  const patterns = pick("pattern", 3);
  const used = new Set(m.patterns.filter((p) => patterns.some((x) => x.id === p.id)).flatMap((p) => p.components));
  const components = [...new Set([...used, ...pick("component", 4).map((c) => c.id)])];
  // Evidence from usable product UI outranks marketing pages for the same match.
  const rank: Record<string, number> = { "production-app": 0, "production-docs": 1, "production-marketing": 2, publication: 3, "secondary-analysis": 4, concept: 5 };
  const references = pick("reference", 8).toSorted((a, b) => rank[a.evidence!]! - rank[b.evidence!]!).slice(0, 4);
  const knowledge = pick("knowledge", 5, (i) => !isLayout(i));
  const layout = pick("knowledge", 3, (i) => isLayout(i) && i.id !== "layout-rules");
  const spec = m.directions.find((d) => d.id === direction);
  out({ direction: direction ?? null, patterns, components, references, knowledge, layout }, () =>
    [
      spec ? `Direction: ${spec.name}. Avoid: ${spec.antiPatterns.join("; ")}.` : "Direction: not given. Read the project's DESIGN.md, or run: di direction",
      `\n## Patterns\n${patterns.map(line).join("\n") || "none match; compose from components"}`,
      `\n## Components\n${components.join(", ") || "none match"}`,
      `\n## References\n${references.map(line).join("\n") || "none match"}`,
      `\n## Rules and knowledge\n${knowledge.map(line).join("\n") || "none match"}`,
      `\n## Layout\n${layout.map(line).join("\n") || "none match"}`,
      `\nNext: di show <id> for anything you will rely on. Before writing layout code: di show layout-rules.`,
    ].join("\n"));
}

function tokens(direction: string | undefined): void {
  const dir = join(root, "packages/tokens/generated");
  const theme = readFileSync(join(dir, "tailwind.css"), "utf8");
  const group = (prefix: string) => [...theme.matchAll(new RegExp(`--${prefix}-([a-z0-9-]+?): var`, "g"))].map((m) => m[1]!).filter((n) => !n.includes("--"));
  const utilities = {
    background: group("background-color").map((n) => `bg-${n}`), text: group("text-color").map((n) => `text-${n}`), border: group("border-color").map((n) => `border-${n}`),
    "any colour property (bg-, text-, border-, fill-, stroke-)": group("color"),
    type: group("text").filter((n) => !n.startsWith("color-")).map((n) => `text-${n}`), radius: group("radius").map((n) => `rounded-${n}`).concat("rounded-full"),
    size: group("spacing").map((n) => `h-${n} / p-${n}`), shadow: group("shadow").map((n) => `shadow-${n}`),
    font: group("font").map((n) => `font-${n}`), notes: [
      "section is the gap between sections of a marketing or article page. In an app screen use gap-6 to gap-8 between blocks, and p-gutter inside them",
      "text-section, text-display and text-hero belong with font-display",
      "h-row is a minimum height for list and table rows",
    ],
    behaviour: ["focus-ring", "focus-ring-inset", "transition-state", "hit-area"],
  };
  if (!direction) return out(utilities, () => Object.entries(utilities).map(([k, v]) => `${k}:\n  ${v.join(", ")}`).join("\n"));
  const files = readdirSync(join(dir, "dtcg")).filter((f) => f.startsWith(`${direction}.`));
  if (!files.length) fail(`Unknown direction "${direction}".`);
  const css = readFileSync(join(dir, "tokens.css"), "utf8");
  const blocks = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([, selector]) => selector!.includes(`[data-direction="${direction}"]`) && !selector!.includes("data-contrast"));
  const label = (s: string) => (s.includes('"dark"') ? "dark" : s.includes('"light"') ? "light" : "base");
  const values = Object.fromEntries(blocks.map(([, s, body]) => [label(s!), Object.fromEntries(body!.split(";").map((d) => d.trim()).filter((d) => d.startsWith("--")).map((d) => [d.slice(0, d.indexOf(":")), d.slice(d.indexOf(":") + 1).trim()]))]));
  out(values, () => `${Object.entries(values).map(([k, v]) => `${k}:\n${Object.entries(v).map(([a, b]) => `  ${a}: ${b}`).join("\n")}`).join("\n")}\n\nDTCG files: ${files.map((f) => `packages/tokens/generated/dtcg/${f}`).join(", ")}`);
}

function designMd(): void {
  const m = manifest();
  const d = m.directions.find((x) => x.id === (opts.direction as Direction | undefined));
  if (!d) fail(`--direction is required: ${m.directions.map((x) => x.id).join(", ")}`);
  const template = readFileSync(join(root, "plugins/design-intelligence/templates/DESIGN.md"), "utf8");
  const fill: Record<string, string> = {
    PROJECT: opts.name ?? "this project", DIRECTION_ID: d.id, DIRECTION_NAME: d.name, PHILOSOPHY: d.philosophy,
    SANS: d.typography.sans, DISPLAY: d.typography.display, MONO: d.typography.mono, TYPE_RULES: list(d.typography.rules),
    COLOR_RULES: list(d.color.rules), SURFACE_RULES: list(d.surface.rules), DENSITY: d.density, MOTION_RULES: list(d.motion.rules),
    PATTERNS: list(d.recommendedPatterns), ANTI_PATTERNS: list(d.antiPatterns),
  };
  const text = template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => fill[key] ?? fail(`Template has unknown field ${key}`));
  if (!opts.out) return console.log(text);
  const target = resolve(opts.out);
  // A project's DESIGN.md holds its own decisions; replacing it silently would lose them.
  if (existsSync(target)) fail(`${target} already exists. Nothing was written. Print to the terminal without --out and merge by hand.`);
  writeFileSync(target, text);
  console.log(`wrote ${target}`);
}

async function lint(paths: string[]): Promise<void> {
  if (!paths.length) fail("Give at least one path: di lint src");
  const missing = paths.filter((p) => !existsSync(p));
  if (missing.length) fail(`Not found: ${missing.join(", ")}`);
  const { lintPaths } = await import("../../../tooling/design-lint/lint.ts");
  const { violations, files } = lintPaths(paths);
  out(violations, () => `${violations.map((v) => `${relative(process.cwd(), v.file).replaceAll("\\", "/")}:${v.line}  ${v.rule}  ${v.match}\n    ${v.fix}`).join("\n")}${violations.length ? "\n" : ""}${violations.length} violation(s) in ${files} files`);
  process.exitCode = violations.length ? 1 : 0;
}

const query = rest.join(" ");
if (opts.help || !command) console.log(HELP);
else if (command === "search") {
  const found = search(query, opts, Number(opts.limit));
  out(found.map(({ text: _text, ...item }) => item), () => found.map(line).join("\n") || "No matches. Try fewer words, or: di pattern");
} else if (command === "show") show(rest[0] ?? fail("Give an id: di show linear-home"));
else if (command === "recommend") recommend(query || fail("Describe the task: di recommend billing settings --direction fintech"));
else if (command === "component" || command === "pattern" || command === "direction") listOrShow(command, rest[0]);
else if (command === "tokens") tokens(rest[0] ?? opts.direction);
else if (command === "design-md") designMd();
else if (command === "lint") await lint(rest);
else if (command === "where") console.log(root);
else if (command === "link") {
  const config = join(homedir(), ".design-intelligence.json");
  writeFileSync(config, `${JSON.stringify({ home: root }, null, 2)}\n`);
  console.log(`${config} now points to ${root}`);
} else fail(`Unknown command "${command}".\n\n${HELP}`);
