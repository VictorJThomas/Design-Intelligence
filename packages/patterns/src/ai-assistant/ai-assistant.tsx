import {
  Badge, Button, Checkbox, ConfirmDialog, Drawer, DrawerBody, DrawerContent, DrawerTrigger, Field, Popover, PopoverContent, PopoverTrigger, Textarea, cn,
} from "@di/ui";
import { Ban, CircleAlert, ExternalLink, Undo2 } from "lucide-react";
import { useEffect, useRef, useState, type ReactElement } from "react";

export interface AssistantSource { id: string; title: string; href: string }
export interface ProposedChange { label: string; before: string; after: string }

export interface Proposal {
  id: string;
  title: string;
  /** The exact effect of applying: what is written, where, how many records, who is notified. */
  effect: string;
  changes: ProposedChange[];
  state: "proposed" | "applying" | "applied" | "discarded" | "reverted" | "denied";
  /** Shown when state is denied: what permission is missing. */
  deniedReason?: string;
}

export type AssistantMessage =
  | { id: string; role: "user"; text: string }
  | {
      id: string;
      role: "assistant";
      text: string;
      /** Records the answer used. An answer with none must say so: set noSources. */
      sources?: AssistantSource[];
      noSources?: boolean;
      proposal?: Proposal;
      /** failed shows Retry. */
      status?: "done" | "failed";
    };

export interface AssistantScope {
  /** Everything the assistant may read, each switchable. */
  readable: { id: string; label: string; enabled: boolean }[];
  onToggle: (id: string, enabled: boolean) => void;
  /** Whether it may propose writes at all. It never writes without confirmation. */
  canPropose: boolean;
}

export interface AiAssistantProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Opens the panel. Render a Button here. */
  trigger?: ReactElement;
  scope: AssistantScope;
  messages: AssistantMessage[];
  /** A response is being produced. Shows Stop instead of Send. */
  running?: boolean;
  onSend: (text: string) => void;
  onStop: () => void;
  onRetry: (messageId: string) => void;
  onApprove: (proposalId: string) => void;
  onEdit: (proposalId: string) => void;
  onDiscard: (proposalId: string) => void;
  onUndo: (proposalId: string) => void;
  container?: HTMLElement | null | undefined;
}

function ScopeBar({ scope }: { scope: AssistantScope }) {
  const active = scope.readable.filter((item) => item.enabled);
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-subtle px-6 py-2 text-label">
      <p className="min-w-0 flex-1 text-secondary">
        Can see: <span className="text-primary">{active.length ? active.map((item) => item.label).join(", ") : "nothing"}</span>
        {". "}{scope.canPropose ? "Can suggest changes, never applies them alone." : "Read only."}
      </p>
      <Popover>
        <PopoverTrigger asChild><Button size="sm" variant="ghost">Change scope</Button></PopoverTrigger>
        <PopoverContent title="What the assistant can see" align="end">
          <div className="flex flex-col gap-3">
            {scope.readable.map((item) => (
              <Checkbox key={item.id} label={item.label} checked={item.enabled} onCheckedChange={(checked) => scope.onToggle(item.id, checked === true)} />
            ))}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

function Diff({ changes }: { changes: ProposedChange[] }) {
  return (
    <ul className="divide-y divide-subtle">
      {changes.map((change) => (
        <li key={change.label} className="py-2 text-label">
          <p className="font-medium text-primary">{change.label}</p>
          <p className="mt-0.5 flex flex-wrap gap-x-2 text-primary">
            <span className="text-secondary"><span className="sr-only">Before: </span><del>{change.before}</del></span>
            <span aria-hidden className="text-muted">→</span>
            <span><span className="sr-only">After: </span><ins>{change.after}</ins></span>
          </p>
        </li>
      ))}
    </ul>
  );
}

function ProposalCard({ proposal, props }: { proposal: Proposal; props: AiAssistantProps }) {
  const [confirming, setConfirming] = useState(false);
  const count = proposal.changes.length;
  return (
    <section aria-label={`Proposed change: ${proposal.title}`} className="mt-3 flex flex-col gap-3 rounded-card border border-default p-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-body font-medium text-primary">{proposal.title}</h3>
        <Badge tone={proposal.state === "applied" ? "success" : proposal.state === "denied" ? "danger" : "neutral"}>
          {{ proposed: "Not applied yet", applying: "Applying", applied: "Applied", discarded: "Discarded", reverted: "Undone", denied: "Not allowed" }[proposal.state]}
        </Badge>
      </div>
      <Diff changes={proposal.changes} />
      {proposal.state === "denied" && (
        <p className="flex items-start gap-2 text-label text-status-danger-text"><Ban aria-hidden className="mt-0.5 size-4 shrink-0" />{proposal.deniedReason ?? "You do not have permission to apply this."}</p>
      )}
      {(proposal.state === "proposed" || proposal.state === "applying") && (
        // Below the changes and never pinned: a person scrolls past what they approve.
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="sm" loading={proposal.state === "applying"} onClick={() => setConfirming(true)}>Approve</Button>
          <Button size="sm" onClick={() => props.onEdit(proposal.id)} unavailableReason={proposal.state === "applying" ? "Applying now" : undefined}>Edit</Button>
          <Button size="sm" variant="ghost" onClick={() => props.onDiscard(proposal.id)} unavailableReason={proposal.state === "applying" ? "Applying now" : undefined}>Discard</Button>
        </div>
      )}
      {proposal.state === "applied" && (
        <div className="flex items-center gap-2">
          <Button size="sm" icon={<Undo2 aria-hidden />} onClick={() => props.onUndo(proposal.id)}>Undo</Button>
          <span className="text-label text-secondary">Reverts all {count} {count === 1 ? "change" : "changes"}.</span>
        </div>
      )}
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        tone="default"
        title={`Apply ${count} ${count === 1 ? "change" : "changes"}?`}
        description={proposal.effect}
        confirmLabel={`Apply ${count} ${count === 1 ? "change" : "changes"}`}
        container={props.container}
        onConfirm={() => { setConfirming(false); props.onApprove(proposal.id); }}
      />
    </section>
  );
}

function Message({ message, props }: { message: AssistantMessage; props: AiAssistantProps }) {
  if (message.role === "user") {
    return (
      <li className="self-end rounded-card bg-sunken px-3 py-2 text-body text-primary">
        <span className="sr-only">You: </span>{message.text}
      </li>
    );
  }
  return (
    <li className={cn("flex flex-col gap-2 border-s-2 ps-3", message.status === "failed" ? "border-status-danger" : "border-default")}>
      <div className="flex items-center gap-2">
        <span className="text-label font-medium text-secondary">Assistant</span>
        <Badge>Generated</Badge>
      </div>
      <p className="text-body text-primary">{message.text}</p>
      {message.status === "failed" && (
        <div className="flex items-center gap-2 text-label text-status-danger-text">
          <CircleAlert aria-hidden className="size-4" />
          <span>This answer did not finish.</span>
          <Button size="sm" onClick={() => props.onRetry(message.id)}>Retry</Button>
        </div>
      )}
      {message.sources && message.sources.length > 0 && (
        <div>
          <p className="text-caption text-muted">Sources</p>
          <ul className="mt-0.5 flex flex-col gap-0.5">
            {message.sources.map((source) => (
              <li key={source.id}>
                <a href={source.href} className="focus-ring inline-flex items-center gap-1 text-label text-accent underline">
                  {source.title}<ExternalLink aria-hidden className="size-3" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {message.noSources && <p className="text-caption text-muted">No sources: this answer did not use any of your records.</p>}
      {message.proposal && <ProposalCard proposal={message.proposal} props={props} />}
    </li>
  );
}

/**
 * Presentational. The caller owns the model, the history and every write: this only shows scope, answers
 * with sources, reviewable proposals and the confirmation step, and reports what the person chose.
 */
export function AiAssistant(props: AiAssistantProps) {
  const { open, onOpenChange, trigger, scope, messages, running = false, onSend, onStop, container } = props;
  const [draft, setDraft] = useState("");
  const log = useRef<HTMLOListElement>(null);
  // Start at the top of the newest message, so a long answer or proposal is read from its beginning.
  useEffect(() => { log.current?.lastElementChild?.scrollIntoView({ block: "start" }); }, [messages.length]);
  const send = () => {
    const text = draft.trim();
    if (!text || running) return;
    onSend(text);
    setDraft("");
  };
  return (
    <Drawer open={open} onOpenChange={onOpenChange} modal={false}>
      {trigger && <DrawerTrigger asChild>{trigger}</DrawerTrigger>}
      <DrawerContent title="Assistant" description="Answers are generated by an AI model and can be wrong. Check sources before you rely on them." container={container} bottomOnMobile>
        <ScopeBar scope={scope} />
        <DrawerBody className="py-4">
          {messages.length === 0 ? (
            <p className="text-body text-secondary">Ask about the records listed above. Nothing is changed until you approve it.</p>
          ) : (
            <div role="log" aria-label="Conversation">
              <ol ref={log} className="flex flex-col gap-5">
                {messages.map((message) => <Message key={message.id} message={message} props={props} />)}
              </ol>
            </div>
          )}
          {running && (
            <p role="status" className="mt-5 text-label text-secondary">Working on an answer. You can stop it at any time.</p>
          )}
        </DrawerBody>
        <form
          className="flex flex-col gap-2 border-t border-subtle px-6 py-4"
          onSubmit={(event) => { event.preventDefault(); send(); }}
        >
          <Field label="Ask a question">
            <Textarea
              minRows={1} maxRows={6} value={draft} onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => { if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) { event.preventDefault(); send(); } }}
            />
          </Field>
          <div className="flex items-center justify-between gap-2">
            <span className="text-caption text-muted">Ctrl+Enter to send</span>
            {running ? <Button onClick={onStop}>Stop</Button> : <Button type="submit" variant="primary" unavailableReason={draft.trim() ? undefined : "Write a question first"}>Send</Button>}
          </div>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
