import { Command } from "cmdk";
import { Search } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { useReturnFocus } from "../lib/use-return-focus.ts";
import { useEffect, useId, useState, type ReactNode } from "react";

/** One thing a user can do. The same object can feed this palette, a menu and a keyboard shortcut. */
export interface SemanticAction {
  id: string;
  label: string;
  keywords?: string[];
  group?: string;
  /** Display hint such as "Ctrl+N". */
  shortcut?: string;
  icon?: ReactNode;
  run: () => void;
  /** Why the action cannot run now. It stays listed and explains itself. */
  unavailableReason?: string | undefined;
}

/** Opens on Ctrl+K or Cmd+K, closes on the same. Wire the result to CommandPalette. */
export function useCommandPalette(initialOpen = false) {
  const [open, setOpen] = useState(initialOpen);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);
  return { open, onOpenChange: setOpen };
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  actions: SemanticAction[];
  /** Accessible name of the dialog. */
  label?: string;
  placeholder?: string;
  emptyMessage?: string;
  /** Results are still arriving, for example from a server. */
  loading?: boolean;
  /** Set when the caller filters actions itself, for example server side. */
  filter?: boolean;
  query?: string;
  onQueryChange?: (query: string) => void;
  container?: HTMLElement | null | undefined;
}

const itemClass =
  // design-lint-allow focus-removed: the active option shows an inset focus-coloured outline and bg-hover (data-selected)
  "flex min-h-control-md cursor-default select-none items-center gap-3 rounded-item px-3 py-1.5 text-body text-primary outline-none data-[selected=true]:bg-hover data-[selected=true]:outline-2 data-[selected=true]:-outline-offset-2 data-[selected=true]:outline-focus-ring [&_svg]:size-4 [&_svg]:shrink-0";

/** Predictable ranking: exact label, label start, word start, inside the label, then keywords. Every typed word must match. */
function rank(_id: string, search: string, [label = "", ...keywords]: string[] = []): number {
  const query = search.trim().toLowerCase();
  const name = label.toLowerCase();
  if (name === query) return 1;
  if (name.startsWith(query)) return 0.9;
  const scores = query.split(/\s+/).map((word) => {
    if (name.split(/[\s-]+/).some((part) => part.startsWith(word))) return 0.7;
    if (name.includes(word)) return 0.5;
    return keywords.some((k) => k.toLowerCase().includes(word)) ? 0.2 : 0;
  });
  return Math.min(...scores);
}

export function CommandPalette({
  open, onOpenChange, actions, label = "Command palette", placeholder = "Type a command or search", emptyMessage = "No matching commands",
  loading = false, filter = true, query, onQueryChange, container,
}: CommandPaletteProps) {
  const reasonPrefix = useId();
  const focus = useReturnFocus();
  const groups = new Map<string, SemanticAction[]>();
  for (const action of actions) {
    const key = action.group ?? "";
    groups.set(key, [...(groups.get(key) ?? []), action]);
  }
  const choose = (action: SemanticAction) => {
    if (action.unavailableReason) return;
    onOpenChange(false);
    action.run();
  };
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal container={container}>
        <DialogPrimitive.Overlay data-motion="fade" className="fixed inset-0 z-40 bg-scrim" />
        <DialogPrimitive.Content
          data-motion="dialog"
          onOpenAutoFocus={focus.remember}
          onCloseAutoFocus={focus.restore}
          aria-describedby={undefined}
          // design-lint-allow focus-removed: dialog content is only a programmatic focus target, never tabbable
          className="fixed inset-x-0 top-[12dvh] z-40 mx-auto w-[calc(100vw-2rem)] max-w-[36rem] overflow-hidden rounded-overlay border border-subtle bg-overlay-bg text-primary shadow-overlay outline-none"
        >
          <DialogPrimitive.Title className="sr-only">{label}</DialogPrimitive.Title>
          <Command label={label} shouldFilter={filter} filter={rank}>
            <div className="flex items-center gap-2 border-b border-subtle px-3">
              <Search aria-hidden className="size-4 shrink-0 text-muted" />
              <Command.Input
                value={query}
                onValueChange={onQueryChange}
                placeholder={placeholder}
                // design-lint-allow focus-removed: always the focused element while open, and the active option shows the outline
                className="h-control-lg w-full bg-transparent text-body text-primary outline-none placeholder:text-muted"
              />
            </div>
            {/* Messages sit outside the list: a listbox may contain only options. */}
            {loading
              ? <p role="status" className="px-3 py-6 text-center text-body text-secondary">Loading…</p>
              : <Command.Empty className="px-3 py-6 text-center text-body text-secondary">{emptyMessage}</Command.Empty>}
            <Command.List label="Results" className="max-h-80 overflow-y-auto p-1 empty:p-0">
              {[...groups].map(([group, items]) => (
                <Command.Group
                  key={group}
                  heading={group || undefined}
                  className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-caption [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted"
                >
                  {items.map((action) => (
                    <Command.Item
                      key={action.id}
                      value={action.id}
                      keywords={[action.label, ...(action.keywords ?? [])]}
                      aria-disabled={action.unavailableReason ? true : undefined}
                      aria-describedby={action.unavailableReason ? `${reasonPrefix}-${action.id}` : undefined}
                      onSelect={() => choose(action)}
                      className={`${itemClass} ${action.unavailableReason ? "text-muted" : ""}`}
                    >
                      {action.icon && <span aria-hidden className="inline-flex">{action.icon}</span>}
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className={action.unavailableReason ? "text-muted" : undefined}>{action.label}</span>
                        {action.unavailableReason && (
                          <span id={`${reasonPrefix}-${action.id}`} className="text-caption text-muted">{action.unavailableReason}</span>
                        )}
                      </span>
                      {action.shortcut && <kbd className="font-sans text-caption text-muted">{action.shortcut}</kbd>}
                    </Command.Item>
                  ))}
                </Command.Group>
              ))}
            </Command.List>
          </Command>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
