import { DIRECTIONS, PATTERNS, type ReferenceEntry } from "@di/schema";
import { Badge, Button, EmptyState, Input, Select, SelectOption } from "@di/ui";
import { Search } from "lucide-react";
import { Link, useSearchParams } from "react-router";
import { captureUrl, EVIDENCE, humanize, manifest, showCaptures } from "../data.ts";
import { Page } from "../parts/bits.tsx";

const ANY = "any";
const used = new Set(manifest.references.flatMap((r) => r.patterns));
const FILTERS = [
  { key: "evidence", label: "Evidence", options: Object.entries(EVIDENCE).map(([value, e]) => ({ value, label: e.label })), has: (r: ReferenceEntry, v: string) => r.evidenceType === v },
  { key: "direction", label: "Direction", options: DIRECTIONS.map((value) => ({ value, label: humanize(value) })), has: (r: ReferenceEntry, v: string) => r.directions.some((d) => d === v) },
  { key: "pattern", label: "Pattern", options: PATTERNS.filter((p) => used.has(p)).map((value) => ({ value, label: humanize(value) })), has: (r: ReferenceEntry, v: string) => r.patterns.some((p) => p === v) },
];
const searchable = (r: ReferenceEntry) => [r.name, r.source, r.summary, r.productCategory, ...r.tags, ...r.principles].join(" ").toLowerCase();

export function ReferencesPage() {
  // Filters live in the URL: they survive reload and can be shared.
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const set = (key: string, value: string) =>
    setParams((previous) => {
      const next = new URLSearchParams(previous);
      if (value && value !== ANY) next.set(key, value);
      else next.delete(key);
      return next;
    }, { replace: true });
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = manifest.references.filter((r) =>
    FILTERS.every((f) => { const v = params.get(f.key); return !v || f.has(r, v); }) && terms.every((t) => searchable(r).includes(t)));
  const clear = <Button onClick={() => setParams({}, { replace: true })}>Clear search and filters</Button>;

  return (
    <Page title="References" intro="Interfaces captured first-hand and analysed for what can be reused. Check the evidence label before you rely on one.">
      <div className="flex flex-wrap items-center gap-2">
        <div className="w-full sm:w-72">
          <Input type="search" aria-label="Search references" placeholder="Search references" value={query} onChange={(e) => set("q", e.target.value)} leading={<Search aria-hidden className="size-4" />} />
        </div>
        {FILTERS.map((f) => (
          <Select key={f.key} aria-label={f.label} value={params.get(f.key) ?? ANY} onValueChange={(v) => set(f.key, v)} className="w-auto min-w-36">
            <SelectOption value={ANY} label={`${f.label}: any`} />
            {f.options.map((o) => <SelectOption key={o.value} value={o.value} label={o.label} />)}
          </Select>
        ))}
        <p role="status" className="ml-auto text-label tabular-nums text-muted">{found.length} of {manifest.references.length}</p>
      </div>

      {found.length === 0 ? (
        <EmptyState variant="no-results" title="No references match" description="Try fewer words or remove a filter." actions={clear} />
      ) : (
        <ul className={showCaptures ? "mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3" : "mt-4"}>
          {found.map((r) => (
            <li key={r.id} className={showCaptures ? "" : "border-b border-subtle"}>
              <Link to={`/references/${r.id}`} className={`focus-ring group block rounded-item ${showCaptures ? "" : "grid gap-x-8 gap-y-1 py-4 md:grid-cols-[14rem_1fr_auto]"}`}>
                {showCaptures && r.captures[0] && (
                  <img src={captureUrl(r.captures[0].path)} alt="" loading="lazy" className="mb-3 aspect-[16/10] w-full rounded-card border border-subtle object-cover object-top" />
                )}
                <span className="block text-title group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{r.name}</span>
                <span className={`line-clamp-2 self-start text-secondary ${showCaptures ? "mt-1" : ""}`}>{r.summary}</span>
                <span className={showCaptures ? "mt-2 block" : "md:justify-self-end"}><Badge tone={EVIDENCE[r.evidenceType].tone}>{EVIDENCE[r.evidenceType].label}</Badge></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
}
