import { KnowledgeKind, type KnowledgeMeta } from "@di/schema";
import { Badge, EmptyState } from "@di/ui";
import { Link, useParams } from "react-router";
import { humanize, manifest } from "../data.ts";
import { Facts, Page, Prose, TextLink } from "../parts/bits.tsx";

const TITLES: Record<KnowledgeMeta["kind"], string> = {
  principle: "Principles", "ux-pattern": "UX patterns", accessibility: "Accessibility", typography: "Typography", "agentic-ux": "AI interaction",
  trend: "Trends", "case-study": "Case studies", "research-source": "Research sources",
  layout: "Layout and composition", "layout-pattern": "Layout patterns",
};
const ORDER = KnowledgeKind.options.toSorted((a, b) => Object.keys(TITLES).indexOf(a) - Object.keys(TITLES).indexOf(b));
const STANCE_TONE = { adopt: "success", "adopt-selectively": "info", experiment: "warning", avoid: "danger", "n/a": "neutral" } as const;

export default function KnowledgePage() {
  const { id } = useParams();
  if (id) {
    const k = manifest.knowledge.find((x) => x.id === id);
    if (!k) return <EmptyState variant="no-results" title="No such entry" actions={<TextLink to="/knowledge">All knowledge</TextLink>} />;
    return (
      <article className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <TextLink to="/knowledge">Knowledge</TextLink>
        <h1 className="mt-3 max-w-[24ch] font-display text-display">{k.title}</h1>
        <p className="mt-4 max-w-[60ch] text-reading text-secondary">{k.summary}</p>
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <Prose>{k.body}</Prose>
          <aside>
            <Facts rows={{
              Stance: k.stance === "n/a" ? "None" : <Badge tone={STANCE_TONE[k.stance]}>{humanize(k.stance)}</Badge>,
              Status: humanize(k.horizon), Confidence: humanize(k.confidence), Updated: k.updated,
              Sources: <ul className="flex flex-col gap-2">{k.sources.map((s) => <li key={s.url + s.label}>{/^https?:/.test(s.url) ? <TextLink to={s.url}>{s.label}</TextLink> : s.label} <span className="text-label text-muted">{s.tier}</span></li>)}</ul>,
            }} />
          </aside>
        </div>
      </article>
    );
  }
  return (
    <Page title="Knowledge" intro="What is known, how well it is known, and what to do about it. Forecasts and gaps are labelled as such.">
      {ORDER.map((kind) => (
        <section key={kind} className="mb-10">
          <h2 className="mb-2 text-heading">{TITLES[kind]}</h2>
          <ul>
            {manifest.knowledge.filter((k) => k.kind === kind).map((k) => (
              <li key={k.id} className="border-t border-subtle">
                <Link to={`/knowledge/${k.id}`} className="focus-ring group grid gap-x-8 gap-y-1 rounded-item py-3 md:grid-cols-[18rem_1fr_auto]">
                  <span className="font-medium group-hover:underline">{k.title}</span>
                  <span className="line-clamp-2 self-start text-secondary">{k.summary}</span>
                  <span className="md:w-32 md:text-right">{k.stance !== "n/a" && <Badge tone={STANCE_TONE[k.stance]}>{humanize(k.stance)}</Badge>}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Page>
  );
}
