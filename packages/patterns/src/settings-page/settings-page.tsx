import { Button, Dialog, DialogBody, DialogClose, DialogContent, DialogFooter, DialogTrigger, Field, Input, Switch, cn } from "@di/ui";
import { useState, type ComponentProps, type ReactNode } from "react";

export interface SettingsNavItem { id: string; label: string }

export interface SettingsPageProps {
  title: string;
  /** One entry per SettingsSection, in page order. */
  sections: SettingsNavItem[];
  children: ReactNode;
}

/** Section navigation beside grouped settings. Scroll position is the browser's: links are plain anchors. */
export function SettingsPage({ title, sections, children }: SettingsPageProps) {
  const [current, setCurrent] = useState(sections[0]?.id);
  return (
    <div className="mx-auto grid w-full max-w-5xl gap-gutter p-gutter md:grid-cols-[13rem_minmax(0,1fr)]">
      <h1 className="text-heading text-primary md:col-span-2">{title}</h1>
      <nav aria-label="Settings sections" className="md:sticky md:top-gutter md:self-start">
        <ul className="flex gap-1 overflow-x-auto md:flex-col">
          {sections.map((section) => (
            <li key={section.id} className="shrink-0">
              <a
                href={`#${section.id}`}
                aria-current={current === section.id ? "location" : undefined}
                onClick={() => setCurrent(section.id)}
                className="focus-ring transition-state flex h-control-md items-center rounded-item px-2.5 text-body text-secondary hover:bg-hover hover:text-primary aria-[current=location]:bg-selected aria-[current=location]:font-medium aria-[current=location]:text-primary"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex min-w-0 flex-col gap-gutter">{children}</div>
    </div>
  );
}

export interface SettingsSectionProps extends Omit<ComponentProps<"section">, "title"> {
  id: string;
  title: string;
  description?: string;
}

export function SettingsSection({ id, title, description, className, children, ...props }: SettingsSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-gutter", className)} {...props}>
      <h2 id={`${id}-title`} className="text-title text-primary">{title}</h2>
      {description && <p className="mt-1 text-body text-secondary">{description}</p>}
      <div className="mt-4 divide-y divide-subtle rounded-card border border-subtle bg-surface">{children}</div>
    </section>
  );
}

export interface SettingsRowProps { label: string; description?: string; children: ReactNode; className?: string }

/** A label and explanation on the start side, the control on the end side. Text fields here wait for the save bar. */
export function SettingsRow({ label, description, children, className }: SettingsRowProps) {
  return (
    <div className={cn("p-4", className)}>
      {/* One layout for every control: label and description start side, control end side, stacked below sm. */}
      <Field
        label={label}
        description={description}
        className="sm:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] sm:gap-x-6 sm:[&>[aria-live]]:col-start-2 sm:[&>label]:col-start-1 sm:[&>p]:col-start-1 sm:[&>:not(label,p,[aria-live])]:col-start-2 sm:[&>:not(label,p,[aria-live])]:row-span-3 sm:[&>:not(label,p,[aria-live])]:row-start-1"
      >
        {children}
      </Field>
    </div>
  );
}

export interface SettingsSwitchRowProps {
  label: string;
  description?: string;
  checked: boolean;
  /** Applies at once: there is no save step for a switch. */
  onCheckedChange: (checked: boolean) => void;
  /** The change is being saved. */
  pending?: boolean;
  unavailableReason?: string | undefined;
}

export function SettingsSwitchRow({ label, description, checked, onCheckedChange, pending, unavailableReason }: SettingsSwitchRowProps) {
  return (
    <div className="p-4">
      <Switch label={label} description={description} checked={checked} onCheckedChange={onCheckedChange} pending={pending} unavailableReason={unavailableReason} />
    </div>
  );
}

export interface SettingsSaveBarProps {
  /** Shown only while there are unsaved edits. */
  dirty: boolean;
  saving?: boolean;
  /** Set when the last save failed; the edits are kept. */
  error?: string | undefined;
  onSave: () => void;
  onDiscard: () => void;
}

export function SettingsSaveBar({ dirty, saving = false, error, onSave, onDiscard }: SettingsSaveBarProps) {
  return (
    <div role="status" aria-live="polite">
      {dirty && (
        <div className="sticky bottom-gutter z-30 flex flex-wrap items-center gap-3 rounded-card border border-default bg-overlay-bg p-3 shadow-overlay">
          <p className={cn("min-w-0 flex-1 text-body", error ? "text-status-danger-text" : "text-primary")}>
            {error ?? "You have unsaved changes"}
          </p>
          <Button onClick={onDiscard} unavailableReason={saving ? "Saving in progress" : undefined}>Discard</Button>
          <Button variant="primary" loading={saving} onClick={onSave}>{error ? "Try again" : "Save changes"}</Button>
        </div>
      )}
    </div>
  );
}

export interface DangerZoneProps {
  title: string;
  description: string;
  /** Names the action, for example "Delete workspace". */
  actionLabel: string;
  /** The exact text the person must type, usually the object's name. */
  confirmText: string;
  onConfirm: () => void;
  pending?: boolean;
  id?: string;
}

/** Visually separate, and never one click from destruction: the typed name proves intent. */
export function DangerZone({ title, description, actionLabel, confirmText, onConfirm, pending = false, id = "danger-zone" }: DangerZoneProps) {
  const [typed, setTyped] = useState("");
  const matches = typed === confirmText;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-gutter">
      <h2 id={`${id}-title`} className="text-title text-status-danger-text">Danger zone</h2>
      <div className="mt-4 flex flex-col items-start gap-4 rounded-card border border-status-danger p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-body font-medium text-primary">{title}</p>
          <p className="text-label text-secondary">{description}</p>
        </div>
        <Dialog onOpenChange={() => setTyped("")}>
          <DialogTrigger asChild><Button variant="danger">{actionLabel}</Button></DialogTrigger>
          <DialogContent title={actionLabel} description={description} size="sm">
            <DialogBody>
              <Field label={`Type ${confirmText} to confirm`}>
                <Input value={typed} onChange={(event) => setTyped(event.target.value)} autoComplete="off" spellCheck={false} />
              </Field>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild><Button>Cancel</Button></DialogClose>
              <Button
                variant="danger"
                loading={pending}
                unavailableReason={matches ? undefined : `Type ${confirmText} to enable this`}
                onClick={onConfirm}
              >
                {actionLabel}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
