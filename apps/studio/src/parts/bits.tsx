import type { ReactNode } from "react";
import Markdown from "react-markdown";
import { Link } from "react-router";
import remarkGfm from "remark-gfm";

export const Page = ({ title, intro, children, aside }: { title: string; intro?: ReactNode; children: ReactNode; aside?: ReactNode }) => (
  <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-section">{title}</h1>
        {intro && <p className="mt-2 max-w-[68ch] text-reading text-secondary">{intro}</p>}
      </div>
      {aside}
    </div>
    <div className="mt-8">{children}</div>
  </div>
);

export const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="border-t border-subtle py-6 first:border-t-0 first:pt-0">
    <h2 className="text-title">{title}</h2>
    <div className="mt-3">{children}</div>
  </section>
);

export const Bullets = ({ items }: { items: readonly string[] }) =>
  items.length ? (
    <ul className="flex max-w-[72ch] list-disc flex-col gap-2 pl-4 marker:text-muted">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  ) : <p className="text-muted">None recorded.</p>;

export const Facts = ({ rows }: { rows: Record<string, ReactNode> }) => (
  <dl className="flex flex-col gap-3">
    {Object.entries(rows).map(([term, value]) => (
      <div key={term}>
        <dt className="text-label text-muted">{term}</dt>
        <dd className="mt-0.5 break-words">{value}</dd>
      </div>
    ))}
  </dl>
);

export const TextLink = ({ to, children }: { to: string; children: ReactNode }) => {
  const className = "focus-ring rounded-mark text-accent underline decoration-1 underline-offset-2";
  return /^https?:/.test(to) ? <a className={className} href={to} target="_blank" rel="noreferrer">{children}</a> : <Link className={className} to={to}>{children}</Link>;
};

export const Code = ({ children }: { children: string }) => (
  <pre tabIndex={0} aria-label="Code" className="focus-ring overflow-x-auto rounded-item border border-subtle bg-sunken p-4 font-mono text-label"><code>{children}</code></pre>
);

export const Prose = ({ children }: { children: string }) => (
  <div className="flex max-w-[68ch] flex-col gap-4 text-reading">
    <Markdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children: c }) => <h2 className="mt-4 text-heading">{c}</h2>,
        h2: ({ children: c }) => <h2 className="mt-4 text-title">{c}</h2>,
        h3: ({ children: c }) => <h3 className="mt-2 text-reading font-semibold">{c}</h3>,
        ul: ({ children: c }) => <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-muted">{c}</ul>,
        ol: ({ children: c }) => <ol className="flex list-decimal flex-col gap-2 pl-5 marker:text-muted">{c}</ol>,
        a: ({ href, children: c }) => <TextLink to={href ?? "#"}>{c}</TextLink>,
        code: ({ children: c }) => <code className="rounded-mark bg-sunken px-1 py-0.5 font-mono text-label">{c}</code>,
        table: ({ children: c }) => <div tabIndex={0} role="region" aria-label="Table" className="focus-ring overflow-x-auto"><table className="w-full text-body">{c}</table></div>,
        th: ({ children: c }) => <th className="border-b border-default py-2 pr-4 text-left font-medium">{c}</th>,
        td: ({ children: c }) => <td className="border-b border-subtle py-2 pr-4 align-top">{c}</td>,
      }}
    >{children}</Markdown>
  </div>
);
