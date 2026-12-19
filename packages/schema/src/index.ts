import { z } from "zod";

/** Bump when a breaking change is made to any entry shape. Entries carry the version they were written against. */
export const SCHEMA_VERSION = "1.0.0";

export const DIRECTIONS = ["quiet", "editorial", "fintech", "expressive"] as const;
export const Direction = z.enum(DIRECTIONS);
export type Direction = z.infer<typeof Direction>;

/**
 * What the evidence actually is. This is the field that stops a concept shot
 * or a marketing page from being cited as validated product UX.
 */
export const EvidenceType = z.enum([
  "production-app", // live, usable product UI, captured first-hand
  "production-docs", // live documentation or design-system site
  "production-marketing", // live marketing surface; may embed product imagery
  "concept", // Dribbble and similar; never evidence of usability
  "publication", // research or editorial article
  "secondary-analysis", // third-party write-up of someone else's product
]);

export const PATTERNS = [
  "app-shell", "sidebar-navigation", "header-toolbar", "dashboard-overview", "kpi-cards", "data-table",
  "filters", "search", "settings", "multi-step-form", "form", "detail-panel", "activity-feed", "empty-state",
  "notifications", "command-palette", "ai-assistant", "review-approval", "analytics", "hero", "pricing",
  "landing-section", "article", "documentation", "code-display", "gallery", "bento-grid", "checkout", "onboarding",
  "footer", "status-page", "booking", "theming", "typography-system", "color-system", "elevation-system",
] as const;
export const Pattern = z.enum(PATTERNS);
export type Pattern = z.infer<typeof Pattern>;

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
/** Forces analysis to be specific: one-word verdicts such as "clean" do not fit. */
const finding = z.string().min(25);

export const Capture = z.object({
  path: z.string().regex(/^references\/captures\//),
  viewport: z.object({ width: z.int(), height: z.int() }),
  fullPage: z.boolean(),
  colorScheme: z.enum(["light", "dark"]),
  state: z.string(),
  capturedAt: z.iso.datetime(),
  sha256: z.string().length(64),
});
export type Capture = z.infer<typeof Capture>;

export const ReferenceEntry = z.object({
  schemaVersion: z.literal(SCHEMA_VERSION),
  id,
  name: z.string(),
  source: z.string(),
  url: z.url(),
  captureDate: isoDate,
  evidenceType: EvidenceType,
  productCategory: z.string(),
  directions: z.array(Direction),
  patterns: z.array(Pattern).min(1),
  tags: z.array(z.string()),
  summary: z.string().min(60).max(400),
  captures: z.array(Capture),
  /** Computed styles read from the live DOM. Facts, not estimates from pixels. */
  measured: z.array(z.object({ target: z.string(), property: z.string(), value: z.string() })),
  visual: z.object({
    composition: finding,
    hierarchy: finding,
    layout: finding,
    spacing: finding,
    typography: finding,
    color: finding,
    surfaces: finding,
    icons: z.string(),
  }),
  interaction: z.object({ observed: z.array(z.string()), notObserved: z.array(z.string()) }),
  responsive: z.object({ evidence: z.enum(["captured", "none"]), notes: z.string() }),
  accessibility: z.array(z.string()),
  principles: z.array(z.string()).min(1),
  implementation: z.array(z.string()).min(1),
  doNotCopy: z.array(z.string()).min(1),
  limitations: z.array(z.string()).min(1),
  confidence: z.enum(["high", "medium", "low"]),
  provenance: z.object({
    capturedBy: z.string(),
    method: z.string(),
    rightsHolder: z.string(),
    license: z.string(),
    /** Third-party captures default to false. Only an explicit licence makes one true. */
    redistributable: z.boolean(),
  }),
  review: z.object({ status: z.enum(["draft", "reviewed"]), reviewedBy: z.string().nullable(), notes: z.string() }),
});
export type ReferenceEntry = z.infer<typeof ReferenceEntry>;

/** Epistemic status. Mirrors the five-way split the project brief requires. */
export const Horizon = z.enum(["observed", "emerging", "forecast", "gap", "recommendation"]);

export const KnowledgeKind = z.enum([
  "research-source", "principle", "trend", "case-study", "ux-pattern", "accessibility", "typography", "agentic-ux",
  "layout", "layout-pattern",
]);

/** Extra metadata for kind layout-pattern. See docs/layout-composition/BRIEF.md. */
export const LayoutMeta = z.object({
  category: z.enum(["page", "section", "collection", "form", "component", "overlay"]),
  models: z.array(z.enum(["grid", "flex", "flow", "positioning", "multicol", "container-query"])).min(1),
  responsive: z.array(z.enum(["reflow", "stack", "wrap", "collapse", "scroll", "hide", "relocate"])),
  references: z.array(id),
  library: z.array(id),
  example: z.string().nullable(),
});

/** Frontmatter for every file in knowledge/. JSON-in-frontmatter keeps parsing dependency-free. */
export const KnowledgeMeta = z.object({
  id,
  title: z.string(),
  kind: KnowledgeKind,
  horizon: Horizon,
  summary: z.string().min(40).max(400),
  directions: z.array(Direction),
  patterns: z.array(Pattern),
  stance: z.enum(["adopt", "adopt-selectively", "experiment", "avoid", "n/a"]),
  confidence: z.enum(["high", "medium", "low"]),
  sources: z.array(z.object({ label: z.string(), url: z.string(), tier: z.enum(["primary", "secondary", "internal"]) })).min(1),
  updated: isoDate,
  layout: LayoutMeta.optional(),
});
export type KnowledgeMeta = z.infer<typeof KnowledgeMeta>;

export const ComponentContract = z.object({
  name: z.string(),
  id,
  status: z.enum(["stable", "beta"]),
  summary: z.string(),
  import: z.string(),
  useWhen: z.array(z.string()).min(1),
  avoidWhen: z.array(z.string()).min(1),
  props: z.array(z.object({
    name: z.string(), type: z.string(), default: z.string().nullable(), required: z.boolean(), description: z.string(),
  })),
  variants: z.record(z.string(), z.array(z.string())),
  /** Every state must be listed as supported, or given a reason for being inapplicable. */
  states: z.object({
    default: z.string(), hover: z.string(), active: z.string(), focusVisible: z.string(), selected: z.string(),
    disabled: z.string(), loading: z.string(), error: z.string(),
  }),
  keyboard: z.array(z.object({ keys: z.string(), action: z.string() })),
  aria: z.array(z.string()).min(1),
  responsive: z.string(),
  tokens: z.array(z.string()).min(1),
  patterns: z.array(Pattern),
  example: z.string(),
});
export type ComponentContract = z.infer<typeof ComponentContract>;

export const PatternContract = z.object({
  name: z.string(),
  id,
  pattern: Pattern,
  purpose: z.string(),
  import: z.string(),
  useWhen: z.array(z.string()).min(1),
  avoidWhen: z.array(z.string()).min(1),
  directions: z.partialRecord(Direction, z.string()),
  composition: z.array(z.string()).min(1),
  components: z.array(id),
  interaction: z.array(z.string()).min(1),
  responsive: z.string(),
  accessibility: z.array(z.string()).min(1),
  references: z.array(id),
  /** Required for AI patterns: scope, provenance, review, permissions, confirmation. */
  ai: z.object({
    scope: z.string(), provenance: z.string(), review: z.string(), permissions: z.string(), confirmation: z.string(),
  }).optional(),
  example: z.string(),
});
export type PatternContract = z.infer<typeof PatternContract>;

export const DirectionSpec = z.object({
  id: Direction,
  name: z.string(),
  philosophy: z.string().min(120),
  useCases: z.array(z.string()).min(2),
  notFor: z.array(z.string()).min(1),
  references: z.array(id),
  typography: z.object({
    sans: z.string(), display: z.string(), mono: z.string(), rules: z.array(z.string()).min(2),
  }),
  color: z.object({ neutral: z.string(), accent: z.string(), rules: z.array(z.string()).min(2) }),
  surface: z.object({ radius: z.string(), elevation: z.string(), rules: z.array(z.string()).min(1) }),
  density: z.string(),
  motion: z.object({ fast: z.string(), base: z.string(), rules: z.array(z.string()).min(1) }),
  adaptation: z.record(z.string(), z.string()),
  recommendedPatterns: z.array(Pattern).min(3),
  antiPatterns: z.array(z.string()).min(3),
});
export type DirectionSpec = z.infer<typeof DirectionSpec>;

export interface Manifest {
  schemaVersion: string;
  references: ReferenceEntry[];
  knowledge: (KnowledgeMeta & { path: string; body: string })[];
  components: ComponentContract[];
  patterns: PatternContract[];
  directions: DirectionSpec[];
}
