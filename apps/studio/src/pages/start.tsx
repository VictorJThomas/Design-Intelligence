import { Link } from "react-router";
import { manifest } from "../data.ts";
import { Code, Page } from "../parts/bits.tsx";

const ROUTES = [
  { to: "/references", title: "See how real products solve it", text: "Captured interfaces, each with measured styles, what to reuse and what not to copy." },
  { to: "/directions", title: "Choose a visual direction", text: "One component set in four characters. Compare them side by side before committing." },
  { to: "/patterns", title: "Start from a working pattern", text: "Tables with filters, settings, approval flows and more, with every state handled." },
  { to: "/components", title: "Look up a component", text: "When to use it, when not to, its states, keyboard behaviour and tokens." },
  { to: "/knowledge", title: "Check a design decision", text: "Sourced rules, with forecasts and open questions kept apart from observed practice." },
];

export default function StartPage() {
  return (
    <Page title="What are you designing?" intro="A library of analysed interfaces, design directions and production components. You and your coding agent read the same records.">
      <ul className="max-w-4xl border-b border-subtle">
        {ROUTES.map((r) => (
          <li key={r.to} className="border-t border-subtle">
            <Link to={r.to} className="focus-ring group grid gap-x-10 gap-y-1 rounded-item py-5 sm:grid-cols-[18rem_1fr]">
              <span className="text-title group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{r.title}</span>
              <span className="text-secondary">{r.text}</span>
            </Link>
          </li>
        ))}
      </ul>
      <section className="mt-12 max-w-4xl">
        <h2 className="text-heading">From any project</h2>
        <p className="mt-2 max-w-[68ch] text-secondary">The <code className="font-mono text-label">di</code> command answers with short, structured records, so an agent never has to load the whole library.</p>
        <div className="mt-4"><Code>{`di recommend "transactions table with filters" --direction fintech
di show data-view
di lint src`}</Code></div>
        <p className="mt-4 text-label text-muted">{manifest.references.length} references, {manifest.knowledge.length} knowledge entries, {manifest.components.length} components, {manifest.patterns.length} patterns.</p>
      </section>
    </Page>
  );
}
