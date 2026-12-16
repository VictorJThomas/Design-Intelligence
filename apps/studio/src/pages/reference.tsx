import { Badge, EmptyState } from "@di/ui";
import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router";
import { captureUrl, EVIDENCE, humanize, manifest, showCaptures } from "../data.ts";
import { Bullets, Facts, Section, TextLink } from "../parts/bits.tsx";

const captureLabel = (path: string) => humanize(path.split("/").at(-1)!.replace(".png", ""));

export default function ReferencePage() {
  const { id } = useParams();
  const [shown, setShown] = useState(0);
  const r = manifest.references.find((x) => x.id === id);
  if (!r) return <EmptyState variant="no-results" title="No such reference" description={`Nothing has the id "${id}".`} actions={<TextLink to="/references">All references</TextLink>} />;
  const evidence = EVIDENCE[r.evidenceType];
  const capture = r.captures[shown];
  const patterns = manifest.patterns.filter((p) => p.references.includes(r.id));

  return (
    <article className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <TextLink to="/references">References</TextLink>
      <h1 className="mt-3 font-display text-section">{r.name}</h1>
      <p className="mt-3 max-w-[68ch] text-reading text-secondary">{r.summary}</p>

      {showCaptures && capture && (
        <div className="mt-6">
          <div className="max-h-[80vh] overflow-y-auto rounded-card border border-subtle bg-sunken" tabIndex={0} role="region" aria-label="Capture">
            <img src={captureUrl(capture.path)} alt={`${r.name}, ${captureLabel(capture.path)}`} width={capture.viewport.width} className="mx-auto h-auto max-w-full" />
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose a capture">
            {r.captures.map((c, i) => (
              <button key={c.path} type="button" aria-pressed={i === shown} onClick={() => setShown(i)} className="focus-ring transition-state h-control-sm rounded-control px-2.5 text-label text-secondary hover:bg-hover aria-pressed:bg-selected aria-pressed:font-medium aria-pressed:text-primary">{captureLabel(c.path)}</button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div>
          <Section title="Principles to reuse"><Bullets items={r.principles} /></Section>
          <Section title="How to implement"><Bullets items={r.implementation} /></Section>
          <Section title="Do not copy"><Bullets items={r.doNotCopy} /></Section>
          <Section title="Visual analysis">
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-[8rem_1fr]">
              {Object.entries(r.visual).map(([k, v]) => (
                <div key={k} className="contents"><dt className="text-muted">{humanize(k)}</dt><dd className="max-w-[68ch]">{v}</dd></div>
              ))}
            </dl>
          </Section>
          <Section title="Interaction">
            <h3 className="mb-2 font-medium">Observed</h3><Bullets items={r.interaction.observed} />
            <h3 className="mb-2 mt-5 font-medium">Not observed</h3><Bullets items={r.interaction.notObserved} />
          </Section>
          <Section title="Responsive behaviour"><p className="max-w-[68ch]">{r.responsive.notes}</p></Section>
          <Section title="Accessibility"><Bullets items={r.accessibility} /></Section>
          {r.measured.length > 0 && (
            <Section title="Measured values">
              <div className="focus-ring overflow-x-auto" tabIndex={0} role="region" aria-label="Measured values">
                <table className="w-full">
                  <thead><tr className="text-left text-label text-muted"><th className="py-2 pr-4 font-medium">Element</th><th className="py-2 pr-4 font-medium">Property</th><th className="py-2 font-medium">Value</th></tr></thead>
                  <tbody>{r.measured.map((m) => <tr key={`${m.target}${m.property}`} className="border-t border-subtle"><td className="py-2 pr-4">{m.target}</td><td className="py-2 pr-4 text-secondary">{m.property}</td><td className="py-2 font-mono text-label">{m.value}</td></tr>)}</tbody>
                </table>
              </div>
            </Section>
          )}
        </div>

        <aside className="lg:border-l lg:border-subtle lg:pl-8">
          <Facts rows={{
            Evidence: <><Badge tone={evidence.tone}>{evidence.label}</Badge><span className="mt-1.5 block text-label text-secondary">{evidence.meaning}</span></>,
            Confidence: humanize(r.confidence),
            Captured: r.captureDate,
            Source: <TextLink to={r.url}>{r.source} <ExternalLink aria-hidden className="inline size-3.5" /></TextLink>,
            Directions: r.directions.map(humanize).join(", ") || "None",
            Patterns: r.patterns.map(humanize).join(", "),
            "Used by": patterns.length ? patterns.map((p) => <span key={p.id} className="block py-0.5"><TextLink to={`/patterns/${p.id}`}>{humanize(p.id)}</TextLink></span>) : "No pattern yet",
            Licence: `${r.provenance.license}. ${r.provenance.redistributable ? "Capture may be shared." : "Capture is private."}`,
            Review: humanize(r.review.status),
          }} />
          <h2 className="mb-2 mt-8 text-title">Limits</h2>
          <div className="text-label text-secondary"><Bullets items={r.limitations} /></div>
        </aside>
      </div>
    </article>
  );
}
