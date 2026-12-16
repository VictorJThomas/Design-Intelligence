import { Badge, EmptyState } from "@di/ui";
import type { ComponentContract, PatternContract } from "@di/schema";
import { Link, useParams } from "react-router";
import { humanize, manifest } from "../data.ts";
import { Playground } from "../parts/playground.tsx";
import { Bullets, Code, Facts, Page, Section, TextLink } from "../parts/bits.tsx";

const COPY = {
  components: { title: "Components", intro: "Accessible building blocks. Each contract says when to use the component, when not to, and how it behaves." },
  patterns: { title: "Patterns", intro: "Compositions that solve a whole product problem, built only from the components." },
};

export default function ContractsPage({ kind }: { kind: "components" | "patterns" }) {
  const { id } = useParams();
  if (id) {
    const component = kind === "components" ? manifest.components.find((c) => c.id === id) : undefined;
    const pattern = kind === "patterns" ? manifest.patterns.find((p) => p.id === id) : undefined;
    if (component) return <ComponentPage c={component} />;
    if (pattern) return <PatternPage p={pattern} />;
    return <EmptyState variant="no-results" title={`No ${kind === "components" ? "component" : "pattern"} called "${id}"`} actions={<TextLink to={`/${kind}`}>See all</TextLink>} />;
  }
  const items = kind === "components" ? manifest.components.map((c) => ({ id: c.id, name: humanize(c.id), text: c.summary })) : manifest.patterns.map((p) => ({ id: p.id, name: humanize(p.id), text: p.purpose }));
  return (
    <Page {...COPY[kind]}>
      <ul className="border-b border-subtle">
        {items.map((i) => (
          <li key={i.id} className="border-t border-subtle">
            <Link to={`/${kind}/${i.id}`} className="focus-ring group grid gap-x-8 gap-y-1 rounded-item py-3.5 sm:grid-cols-[14rem_1fr]">
              <span className="font-medium group-hover:underline">{i.name}</span><span className="text-secondary">{i.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}

function Header({ id, back, name, summary, code }: { id: string; back: "components" | "patterns"; name: string; summary: string; code: string }) {
  return (
    <>
      <TextLink to={`/${back}`}>{COPY[back].title}</TextLink>
      <h1 className="mt-3 font-display text-section">{name}</h1>
      <p className="mb-6 mt-3 max-w-[68ch] text-reading text-secondary">{summary}</p>
      <Playground key={id} id={id} height={back === "patterns" ? 560 : 320} />
      <Code>{code}</Code>
    </>
  );
}
const frame = "mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8";
const columns = "mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]";

function ComponentPage({ c }: { c: ComponentContract }) {
  const uses = manifest.patterns.filter((p) => p.components.includes(c.id));
  return (
    <article className={frame}>
      <Header id={c.id} back="components" name={humanize(c.id)} summary={c.summary} code={`${c.import}\n\n${c.example}`} />
      <div className={columns}>
        <div className="min-w-0">
          <Section title="Use it when"><Bullets items={c.useWhen} /></Section>
          <Section title="Choose something else when"><Bullets items={c.avoidWhen} /></Section>
          <Section title="Props">
            <ul className="flex flex-col">
              {c.props.map((p) => (
                <li key={p.name} className="border-t border-subtle py-3 first:border-t-0 first:pt-0">
                  <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-label"><span className="font-medium">{p.name}</span><span className="text-secondary">{p.type}</span>{p.required && <Badge>required</Badge>}{p.default !== null && <span className="text-muted">= {p.default}</span>}</p>
                  <p className="mt-1 max-w-[68ch] text-secondary">{p.description}</p>
                </li>
              ))}
            </ul>
          </Section>
          <Section title="States">
            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[8rem_1fr]">{Object.entries(c.states).map(([k, v]) => <div key={k} className="contents"><dt className="text-muted">{k === "focusVisible" ? "Focus" : humanize(k)}</dt><dd className="max-w-[68ch]">{v}</dd></div>)}</dl>
          </Section>
          {c.keyboard.length > 0 && <Section title="Keyboard"><dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[12rem_1fr]">{c.keyboard.map((k) => <div key={k.keys} className="contents"><dt className="font-mono text-label">{k.keys}</dt><dd>{k.action}</dd></div>)}</dl></Section>}
          <Section title="Accessibility"><Bullets items={c.aria} /></Section>
          <Section title="On small screens"><p className="max-w-[68ch]">{c.responsive}</p></Section>
        </div>
        <aside><Facts rows={{
          Status: humanize(c.status),
          Tokens: <span className="font-mono text-label">{c.tokens.join(", ")}</span>,
          "Used in": uses.length ? uses.map((p) => <span key={p.id} className="block py-0.5"><TextLink to={`/patterns/${p.id}`}>{humanize(p.id)}</TextLink></span>) : "No pattern yet",
        }} /></aside>
      </div>
    </article>
  );
}

function PatternPage({ p }: { p: PatternContract }) {
  return (
    <article className={frame}>
      <Header id={p.id} back="patterns" name={humanize(p.id)} summary={p.purpose} code={`${p.import}\n\n${p.example}`} />
      <div className={columns}>
        <div className="min-w-0">
          <Section title="Use it when"><Bullets items={p.useWhen} /></Section>
          <Section title="Choose something else when"><Bullets items={p.avoidWhen} /></Section>
          <Section title="Composition"><Bullets items={p.composition} /></Section>
          <Section title="Interaction"><Bullets items={p.interaction} /></Section>
          {p.ai && <Section title="AI safeguards"><dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[8rem_1fr]">{Object.entries(p.ai).map(([k, v]) => <div key={k} className="contents"><dt className="text-muted">{humanize(k)}</dt><dd className="max-w-[68ch]">{v}</dd></div>)}</dl></Section>}
          <Section title="In each direction"><dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[8rem_1fr]">{Object.entries(p.directions).map(([k, v]) => <div key={k} className="contents"><dt className="text-muted">{humanize(k)}</dt><dd className="max-w-[68ch]">{v}</dd></div>)}</dl></Section>
          <Section title="On small screens"><p className="max-w-[68ch]">{p.responsive}</p></Section>
          <Section title="Accessibility"><Bullets items={p.accessibility} /></Section>
        </div>
        <aside><Facts rows={{
          Components: p.components.map((c) => <span key={c} className="block py-0.5"><TextLink to={`/components/${c}`}>{humanize(c)}</TextLink></span>),
          References: p.references.length ? p.references.map((r) => <span key={r} className="block py-0.5"><TextLink to={`/references/${r}`}>{manifest.references.find((x) => x.id === r)?.name ?? r}</TextLink></span>) : "None",
        }} /></aside>
      </div>
    </article>
  );
}
