import { Badge, Button, ConfirmDialog, EmptyState, Field, Textarea, cn } from "@di/ui";
import { Bot, ExternalLink, User } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

export type Risk = "low" | "medium" | "high";

export interface ReviewItem {
  id: string;
  title: string;
  author: { name: string; kind: "person" | "agent" };
  /** Why this change is proposed, in one or two sentences. */
  why: string;
  source: { label: string; href: string };
  risk: Risk;
  before: string;
  after: string;
}

export interface ReviewDecision {
  id: string;
  title: string;
  outcome: "approved" | "rejected";
  by: string;
  /** ISO 8601 timestamp. */
  at: string;
  reason?: string;
}

export interface ReviewQueueProps {
  items: ReviewItem[];
  /** Newest first. */
  decisions: ReviewDecision[];
  onApprove: (id: string) => void;
  /** A reason is required before this is called. */
  onReject: (id: string, reason: string) => void;
  /** Called only with the ids of low-risk items. */
  onApproveLowRisk: (ids: string[]) => void;
}

const riskTone = { low: "success", medium: "warning", high: "danger" } as const;
const stamp = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

/** Proposals made by people or agents, reviewed one at a time with a keyboard-friendly list and a visible audit trail. */
export function ReviewQueue({ items, decisions, onApprove, onReject, onApproveLowRisk }: ReviewQueueProps) {
  const [active, setActive] = useState(0);
  const [rejecting, setRejecting] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [batchOpen, setBatchOpen] = useState(false);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const refocus = useRef(false);
  const lowRisk = items.filter((item) => item.risk === "low");
  const current = Math.min(active, Math.max(items.length - 1, 0));

  useEffect(() => {
    if (refocus.current) {
      refocus.current = false;
      rows.current[current]?.focus();
    }
  }, [items.length, current]);

  useEffect(() => {
    if (rejecting) rows.current.find((row) => row?.dataset.id === rejecting)?.querySelector("textarea")?.focus();
  }, [rejecting]);

  const move = (to: number) => {
    const next = Math.max(0, Math.min(items.length - 1, to));
    setActive(next);
    rows.current[next]?.focus();
  };

  const approve = (id: string) => { refocus.current = true; onApprove(id); };
  const startReject = (id: string) => { setRejecting(id); setReason(""); };

  // Single-key shortcuts act only while a row itself has focus, so they never fire while typing or elsewhere (WCAG 2.1.4).
  const onKeyDown = (event: KeyboardEvent<HTMLLIElement>, item: ReviewItem, index: number) => {
    if (event.target !== event.currentTarget || event.ctrlKey || event.metaKey || event.altKey) return;
    switch (event.key) {
      case "j": case "ArrowDown": event.preventDefault(); move(index + 1); break;
      case "k": case "ArrowUp": event.preventDefault(); move(index - 1); break;
      case "a": event.preventDefault(); approve(item.id); break;
      case "r": event.preventDefault(); startReject(item.id); break;
      default:
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-gutter p-gutter">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-heading text-primary">Review queue</h1>
          <p className="text-body text-secondary">{items.length} waiting. Nothing here is applied until you approve it.</p>
        </div>
        <Button
          onClick={() => setBatchOpen(true)}
          unavailableReason={lowRisk.length === 0 ? "No low-risk proposals waiting" : undefined}
        >
          Approve all low risk ({lowRisk.length})
        </Button>
      </header>

      {items.length === 0 ? (
        <EmptyState title="Nothing to review" description="New proposals from people and agents will appear here." />
      ) : (
        <>
          <p className="text-label text-secondary">
            Keyboard: focus a proposal, then press j or k to move, a to approve, r to reject. These keys work only while a proposal is focused.
          </p>
          <ul aria-label="Proposals" className="flex flex-col gap-3">
            {items.map((item, index) => (
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- roving-focus list: the row is the focus target for j, k, a and r
              <li
                key={item.id}
                ref={(node) => { rows.current[index] = node; }}
                data-id={item.id}
                tabIndex={index === current ? 0 : -1}
                aria-label={`${item.title}, ${item.risk} risk, proposed by ${item.author.name}`}
                onFocus={(event) => { if (event.target === event.currentTarget) setActive(index); }}
                onKeyDown={(event) => onKeyDown(event, item, index)}
                className="focus-ring rounded-card border border-subtle bg-surface p-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="min-w-0 flex-1 text-title text-primary">{item.title}</h2>
                  <Badge tone={riskTone[item.risk]} dot>{item.risk[0]!.toUpperCase() + item.risk.slice(1)} risk</Badge>
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-label text-secondary">
                  {item.author.kind === "agent" ? <Bot aria-hidden className="size-4" /> : <User aria-hidden className="size-4" />}
                  Proposed by {item.author.name} ({item.author.kind === "agent" ? "agent" : "person"})
                </p>
                <p className="mt-2 text-body text-primary">{item.why}</p>
                <a href={item.source.href} className="focus-ring mt-1 inline-flex items-center gap-1 text-label text-accent underline">
                  Source: {item.source.label}<ExternalLink aria-hidden className="size-3" />
                </a>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <div className="rounded-item bg-sunken p-3 text-label">
                    <p className="font-medium text-secondary">Before</p>
                    <p className="mt-1 text-primary"><del>{item.before}</del></p>
                  </div>
                  <div className="rounded-item border border-default p-3 text-label">
                    <p className="font-medium text-secondary">After</p>
                    <p className="mt-1 text-primary"><ins>{item.after}</ins></p>
                  </div>
                </div>

                {rejecting === item.id ? (
                  <form
                    className="mt-3 flex flex-col gap-2"
                    onSubmit={(event) => { event.preventDefault(); refocus.current = true; onReject(item.id, reason.trim()); setRejecting(null); }}
                  >
                    <Field label="Reason for rejecting" description="The author sees this, and it is kept in the audit trail." required>
                      <Textarea minRows={2} value={reason} onChange={(event) => setReason(event.target.value)} />
                    </Field>
                    <div className="flex gap-2">
                      <Button type="submit" variant="danger" size="sm" unavailableReason={reason.trim() ? undefined : "Give a reason first"}>Reject proposal</Button>
                      <Button size="sm" onClick={() => setRejecting(null)}>Cancel</Button>
                    </div>
                  </form>
                ) : (
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" variant="primary" aria-label={`Approve ${item.title}`} onClick={() => approve(item.id)}>Approve</Button>
                    <Button size="sm" aria-label={`Reject ${item.title}`} onClick={() => startReject(item.id)}>Reject</Button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      <section aria-labelledby="audit-title">
        <h2 id="audit-title" className="text-title text-primary">Audit trail</h2>
        {decisions.length === 0 ? (
          <p className="mt-2 text-body text-secondary">No decisions yet.</p>
        ) : (
          <ol className="mt-2 divide-y divide-subtle rounded-card border border-subtle">
            {decisions.map((decision) => (
              <li key={decision.id} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 px-4 py-2 text-label">
                <span className={cn("font-medium", decision.outcome === "approved" ? "text-status-success-text" : "text-status-danger-text")}>
                  {decision.outcome === "approved" ? "Approved" : "Rejected"}
                </span>
                <span className="min-w-0 grow basis-48 text-primary">{decision.title}</span>
                <span className="text-secondary">by {decision.by}</span>
                <time dateTime={decision.at} className="tabular-nums text-muted">{stamp.format(new Date(decision.at))}</time>
                {decision.reason && <p className="basis-full text-secondary">Reason: {decision.reason}</p>}
              </li>
            ))}
          </ol>
        )}
      </section>

      <ConfirmDialog
        open={batchOpen}
        onOpenChange={setBatchOpen}
        tone="default"
        title={`Approve ${lowRisk.length} low-risk ${lowRisk.length === 1 ? "proposal" : "proposals"}?`}
        description="Medium and high risk proposals are not included. Each approval is recorded in the audit trail."
        confirmLabel={`Approve ${lowRisk.length}`}
        onConfirm={() => { setBatchOpen(false); onApproveLowRisk(lowRisk.map((item) => item.id)); }}
      />
    </div>
  );
}
