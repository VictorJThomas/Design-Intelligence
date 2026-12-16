import { Button, Drawer, DrawerBody, DrawerContent, Field, IconButton, Input } from "@di/ui";
import { ChevronDown, ChevronUp, ExternalLink, Pencil } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ActivityFeed, type ActivityEvent } from "../activity-feed/activity-feed.tsx";

export interface EditableFieldProps {
  label: string;
  value: string;
  /** Persist the new value. Reject (throw) to keep the editor open with an error. */
  onSave: (value: string) => void | Promise<void>;
  /** Return an error message to block saving. */
  validate?: (value: string) => string | undefined;
}

/** Shows a value with an edit button. Enter saves, Escape cancels, and a saved change can be undone. */
export function EditableField({ label, value, onSave, validate }: EditableFieldProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>();
  const [previous, setPrevious] = useState<string>();
  const editButton = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const returnFocus = useRef(false);

  useEffect(() => {
    if (editing) input.current?.focus();
    else if (returnFocus.current) {
      returnFocus.current = false;
      editButton.current?.focus();
    }
  }, [editing]);

  const close = () => {
    setEditing(false);
    setError(undefined);
    returnFocus.current = true;
  };
  const save = async (next: string, undoing = false) => {
    const problem = validate?.(next);
    if (problem) return setError(problem);
    setSaving(true);
    try {
      await onSave(next);
      setPrevious(undoing ? undefined : value);
      close();
    } catch {
      setError("Could not save. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid gap-1">
      {editing ? (
        <form
          onSubmit={(event) => { event.preventDefault(); void save(draft); }}
          className="grid gap-2"
        >
          <Field label={label} error={error}>
            <Input
              ref={input}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => { if (event.key === "Escape") { event.stopPropagation(); close(); } }}
            />
          </Field>
          <div className="flex gap-2">
            <Button type="submit" variant="primary" size="sm" loading={saving}>Save</Button>
            <Button size="sm" onClick={close}>Cancel</Button>
          </div>
        </form>
      ) : (
        <>
          <p className="text-label text-secondary">{label}</p>
          <div className="flex items-center justify-between gap-2 text-body text-primary">
            <span className="min-w-0 break-words">{value}</span>
            <IconButton ref={editButton} label={`Edit ${label}`} size="sm" onClick={() => { setDraft(value); setEditing(true); }}><Pencil aria-hidden /></IconButton>
          </div>
        </>
      )}
      <div aria-live="polite">
        {previous !== undefined && !editing && (
          <p className="flex items-center gap-2 text-label text-secondary">
            Saved.
            <Button size="sm" variant="ghost" onClick={() => void save(previous, true)}>Undo</Button>
          </p>
        )}
      </div>
    </div>
  );
}

export interface DetailSource { label: string; href: string }

export interface DetailPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  /** Moves through the list behind the panel. Leave a handler undefined at either end. */
  navigation?: { position: string; onPrevious?: () => void; onNext?: () => void };
  /** Fields and other content, usually EditableField. */
  children: ReactNode;
  sources?: DetailSource[];
  history?: ActivityEvent[];
  /** Reference time for relative history times. */
  now?: Date;
}

/** Non-modal: the list stays visible and usable beside the panel, and Escape closes it. */
export function DetailPanel({ open, onOpenChange, title, description, navigation, children, sources, history, now }: DetailPanelProps) {
  const id = useId();
  return (
    <Drawer modal={false} open={open} onOpenChange={onOpenChange}>
      <DrawerContent title={title} description={description}>
        <DrawerBody className="grid content-start gap-6">
          {navigation && (
            <div className="flex items-center gap-1">
              <IconButton label="Previous record" size="sm" variant="secondary" onClick={navigation.onPrevious} unavailableReason={navigation.onPrevious ? undefined : "This is the first record"}><ChevronUp aria-hidden /></IconButton>
              <IconButton label="Next record" size="sm" variant="secondary" onClick={navigation.onNext} unavailableReason={navigation.onNext ? undefined : "This is the last record"}><ChevronDown aria-hidden /></IconButton>
              <p className="ms-2 text-label tabular-nums text-secondary">{navigation.position}</p>
            </div>
          )}
          <div className="grid gap-4">{children}</div>
          {sources && sources.length > 0 && (
            <section aria-labelledby={`${id}-sources`} className="grid gap-2">
              <h3 id={`${id}-sources`} className="text-label font-semibold text-primary">Sources</h3>
              <ul className="grid gap-1">
                {sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href} className="focus-ring transition-state inline-flex items-center gap-1.5 rounded-item text-body text-accent underline underline-offset-2">
                      {source.label}<ExternalLink aria-hidden className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {history && (
            <section aria-labelledby={`${id}-history`} className="grid gap-2">
              <h3 id={`${id}-history`} className="text-label font-semibold text-primary">History</h3>
              <ActivityFeed events={history} label="Change history" headingLevel={4} {...(now ? { now } : {})} empty={<p className="text-body text-secondary">No changes yet.</p>} />
            </section>
          )}
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}
