import { DIRECTION_NAMES, type DirectionName } from "@di/tokens";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@di/ui";
import { useState, type ReactNode } from "react";
import { useNavigate, useParams } from "react-router";
import { humanize, manifest } from "../data.ts";
import { Bullets, Facts, Page, Section, TextLink } from "../parts/bits.tsx";
import { Controls, SPECIMENS } from "../parts/specimens.tsx";

type Theme = "light" | "dark";
const Scope = ({ direction, theme, children }: { direction: DirectionName; theme: Theme; children: ReactNode }) => (
  <div data-direction={direction} data-theme={theme} className="min-w-0 overflow-hidden rounded-card border border-subtle">{children}</div>
);

export default function DirectionsPage() {
  const { id = "compare" } = useParams();
  const navigate = useNavigate();
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === "dark" ? "dark" : "light"));
  return (
    <Page
      title="Directions"
      intro="Four characters built on the same components. A direction changes type, colour, density, shape and motion. It never changes behaviour."
      aside={
        <div role="group" aria-label="Specimen theme" className="flex gap-1 rounded-control bg-sunken p-1">
          {(["light", "dark"] as const).map((t) => <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)} className="focus-ring transition-state h-control-sm rounded-control px-3 text-label text-secondary aria-pressed:bg-surface aria-pressed:text-primary aria-pressed:shadow-raised">{humanize(t)}</button>)}
        </div>
      }
    >
      <Tabs value={id} onValueChange={(v) => void navigate(v === "compare" ? "/directions" : `/directions/${v}`)}>
        <TabsList aria-label="Direction">
          <TabsTrigger value="compare">Compare</TabsTrigger>
          {manifest.directions.map((d) => <TabsTrigger key={d.id} value={d.id}>{d.name}</TabsTrigger>)}
        </TabsList>

        <TabsContent value="compare" className="pt-6">
          <div className="gap-6 xl:columns-2">
            {(["quiet", "fintech", "editorial", "expressive"] as const).map((d) => {
              const Specimen = SPECIMENS[d];
              const spec = manifest.directions.find((x) => x.id === d);
              return (
                <section key={d} className="mb-10 min-w-0 break-inside-avoid">
                  <h2 className="mb-3 text-title">{spec?.name ?? humanize(d)}</h2>
                  <Scope direction={d} theme={theme}><Specimen /></Scope>
                </section>
              );
            })}
          </div>
          <h2 className="mb-1 mt-16 text-heading">The same controls</h2>
          <p className="mb-5 text-secondary">Identical markup and behaviour. Only token values differ.</p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {DIRECTION_NAMES.map((d) => <Scope key={d} direction={d} theme={theme}><Controls /></Scope>)}
          </div>
        </TabsContent>

        {manifest.directions.map((d) => {
          const Specimen = SPECIMENS[d.id];
          return (
            <TabsContent key={d.id} value={d.id} className="pt-6">
              <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
                <Scope direction={d.id} theme={theme}><Specimen /></Scope>
                <Scope direction={d.id} theme={theme}><Controls /></Scope>
              </div>
              <p className="mt-10 max-w-[68ch] text-reading">{d.philosophy}</p>
              <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
                <div>
                  <Section title="Typography"><Bullets items={d.typography.rules} /></Section>
                  <Section title="Colour"><Bullets items={d.color.rules} /></Section>
                  <Section title="Surface"><Bullets items={d.surface.rules} /></Section>
                  <Section title="Motion"><Bullets items={d.motion.rules} /></Section>
                  <Section title="Adapting components"><dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[8rem_1fr]">{Object.entries(d.adaptation).map(([k, v]) => <div key={k} className="contents"><dt className="text-muted">{humanize(k)}</dt><dd className="max-w-[60ch]">{v}</dd></div>)}</dl></Section>
                  <Section title="Anti-patterns"><Bullets items={d.antiPatterns} /></Section>
                </div>
                <aside><Facts rows={{
                  "Use for": <Bullets items={d.useCases} />, "Not for": <Bullets items={d.notFor} />,
                  Typefaces: `${d.typography.display}; ${d.typography.sans}; ${d.typography.mono}`, Density: d.density,
                  References: d.references.map((r) => <span key={r} className="block py-0.5"><TextLink to={`/references/${r}`}>{manifest.references.find((x) => x.id === r)?.name ?? r}</TextLink></span>),
                  Attribute: <code className="font-mono text-label">data-direction="{d.id}"</code>,
                }} /></aside>
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </Page>
  );
}
