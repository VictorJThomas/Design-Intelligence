import {
  Button, Drawer, DrawerBody, DrawerContent, EmptyState, IconButton, Popover, PopoverContent, PopoverTrigger, DrawerTrigger,
  SkeletonGroup, Skeleton, cn,
} from "@di/ui";
import { Bell, CheckCheck } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

export interface NotificationItem {
  id: string;
  title: string;
  body?: string;
  /** ISO 8601 timestamp. */
  time: string;
  read: boolean;
  /** The one thing this notification asks the person to do. */
  action?: { label: string; onSelect: () => void };
}

export interface NotificationCenterProps {
  items: NotificationItem[];
  status?: "ready" | "loading" | "error";
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onRetry?: () => void;
  /** Current time, for grouping by day. Defaults to now. */
  now?: Date;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const wide = "(min-width: 768px)";
function useWide() {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(wide);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => window.matchMedia(wide).matches,
    () => true,
  );
}

const dayKey = (date: Date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
const timeFormat = new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit" });
const dayFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long" });

function groupByDay(items: NotificationItem[], now: Date) {
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const groups = new Map<string, NotificationItem[]>();
  for (const item of [...items].sort((a, b) => b.time.localeCompare(a.time))) {
    const date = new Date(item.time);
    const key = dayKey(date) === dayKey(now) ? "Today" : dayKey(date) === dayKey(yesterday) ? "Yesterday" : dayFormat.format(date);
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }
  return groups;
}

function Row({ item, onMarkRead }: { item: NotificationItem; onMarkRead: (id: string) => void }) {
  return (
    <li className="flex gap-3 border-b border-subtle px-4 py-3 last:border-b-0">
      <span aria-hidden className={cn("mt-1.5 size-2 shrink-0 rounded-full", item.read ? "border border-default" : "bg-accent-interactive")} />
      <div className="min-w-0 flex-1">
        <p className={cn("text-body text-primary", !item.read && "font-semibold")}>
          {!item.read && <span className="sr-only">Unread: </span>}
          {item.title}
        </p>
        {item.body && <p className="text-label text-secondary">{item.body}</p>}
        <p className="mt-0.5 text-caption tabular-nums text-muted">{timeFormat.format(new Date(item.time))}</p>
        {(item.action || !item.read) && (
          <div className="mt-2 flex flex-wrap gap-2">
            {item.action && <Button size="sm" onClick={item.action.onSelect}>{item.action.label}</Button>}
            {!item.read && <Button size="sm" variant="ghost" aria-label={`Mark as read: ${item.title}`} onClick={() => onMarkRead(item.id)}>Mark as read</Button>}
          </div>
        )}
      </div>
    </li>
  );
}

function Panel({ items, status = "ready", onMarkRead, onMarkAllRead, onRetry, now }: NotificationCenterProps) {
  const [opened] = useState(() => new Date());
  const unread = items.filter((item) => !item.read).length;
  const groups = groupByDay(items, now ?? opened);
  return (
    <div className="flex min-h-0 flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-subtle px-4 py-2">
        <p aria-live="polite" className="text-label text-secondary">{status === "ready" ? `${unread} unread` : ""}</p>
        {status === "ready" && unread > 0 && (
          <Button size="sm" variant="ghost" icon={<CheckCheck aria-hidden />} onClick={onMarkAllRead}>Mark all as read</Button>
        )}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {status === "loading" && (
          <SkeletonGroup label="Loading notifications" className="flex flex-col gap-4 p-4">
            {[0, 1, 2].map((i) => <Skeleton key={i} shape="text" className="h-12" />)}
          </SkeletonGroup>
        )}
        {status === "error" && (
          <EmptyState variant="error" title="Notifications did not load" description="Check your connection and try again."
            actions={onRetry && <Button onClick={onRetry}>Try again</Button>} headingLevel={3} />
        )}
        {status === "ready" && items.length === 0 && (
          <EmptyState title="You're all caught up" description="New mentions, approvals and updates appear here." headingLevel={3} />
        )}
        {status === "ready" && [...groups].map(([day, list]) => (
          <section key={day} aria-label={day}>
            <h3 className="sticky top-0 bg-overlay-bg px-4 py-1.5 text-caption font-medium text-muted">{day}</h3>
            <ul>{list.map((item) => <Row key={item.id} item={item} onMarkRead={onMarkRead} />)}</ul>
          </section>
        ))}
      </div>
    </div>
  );
}

/** A bell with an unread count. A popover beside the bell on wide screens, a bottom sheet drawer on narrow ones. */
export function NotificationCenter(props: NotificationCenterProps) {
  const wideScreen = useWide();
  const [localOpen, setLocalOpen] = useState(false);
  const open = props.open ?? localOpen;
  const onOpenChange = props.onOpenChange ?? setLocalOpen;
  const unread = props.items.filter((item) => !item.read).length;
  const bell = (
    <IconButton label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"} className="relative">
      <Bell aria-hidden />
      {unread > 0 && (
        <span aria-hidden className="absolute -end-1 -top-1 grid min-w-4 place-items-center rounded-full bg-accent-interactive px-1 text-caption tabular-nums text-accent-on-interactive">
          {unread > 9 ? "9+" : unread}
        </span>
      )}
    </IconButton>
  );
  if (wideScreen) {
    return (
      <Popover open={open} onOpenChange={onOpenChange}>
        <PopoverTrigger asChild>{bell}</PopoverTrigger>
        <PopoverContent title="Notifications" align="end" className="max-h-[32rem] w-96 overflow-hidden p-0 [&>h2]:px-4 [&>h2]:pt-4">
          <Panel {...props} />
        </PopoverContent>
      </Popover>
    );
  }
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerTrigger asChild>{bell}</DrawerTrigger>
      <DrawerContent title="Notifications" side="bottom">
        <DrawerBody className="p-0"><Panel {...props} /></DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}
