import { cn, EmptyState, Skeleton, SkeletonGroup } from "@di/ui";
import { useState, type ReactNode } from "react";

export interface ActivityEvent {
  id: string;
  actor: string;
  /** What happened, in the past tense: "moved", "commented on", "approved". */
  verb: string;
  object: { label: string; href?: string };
  /** Extra context after the sentence, such as the comment text or "to Review". */
  detail?: ReactNode;
  /** ISO 8601 timestamp. */
  at: string;
}

export interface ActivityFeedProps {
  events: ActivityEvent[];
  label?: string;
  loading?: boolean;
  /** Replaces the default empty state. */
  empty?: ReactNode;
  /** Reference time for "today" and relative text. Defaults to the first render time. */
  now?: Date;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  className?: string;
}

const absolute = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" });
const dayFormat = new Intl.DateTimeFormat("en", { weekday: "long", month: "short", day: "numeric" });
const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

export function relativeTime(at: Date, now: Date): string {
  const seconds = Math.round((at.getTime() - now.getTime()) / 1000);
  const units: [Intl.RelativeTimeFormatUnit, number][] = [["day", 86400], ["hour", 3600], ["minute", 60]];
  for (const [unit, size] of units) if (Math.abs(seconds) >= size) return relative.format(Math.trunc(seconds / size), unit);
  return "just now";
}

function dayLabel(day: Date, now: Date): string {
  const diff = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() - new Date(day.getFullYear(), day.getMonth(), day.getDate()).getTime()) / 86400000);
  return diff === 0 ? "Today" : diff === 1 ? "Yesterday" : dayFormat.format(day);
}

const initials = (name: string) => name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase();

export function ActivityFeed({ events, label = "Recent activity", loading = false, empty, now: nowProp, headingLevel = 3, className }: ActivityFeedProps) {
  const [renderedAt] = useState(() => new Date());
  const now = nowProp ?? renderedAt;
  const Heading = `h${headingLevel}` as const;

  if (loading) {
    return (
      <SkeletonGroup label="Loading activity" className={cn("grid gap-4", className)}>
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="flex items-start gap-3">
            <Skeleton shape="circle" className="size-8 shrink-0" />
            <div className="grid flex-1 gap-2"><Skeleton shape="text" className="w-4/5" /><Skeleton shape="text" className="w-1/3" /></div>
          </div>
        ))}
      </SkeletonGroup>
    );
  }
  if (events.length === 0) {
    return <div className={className}>{empty ?? <EmptyState title="No activity yet" description="Changes your team makes will show up here." headingLevel={headingLevel} className="py-8" />}</div>;
  }

  const sorted = [...events].sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const groups = new Map<string, { day: Date; items: ActivityEvent[] }>();
  for (const event of sorted) {
    const day = new Date(event.at);
    const key = dayKey(day);
    const group = groups.get(key);
    if (group) group.items.push(event);
    else groups.set(key, { day, items: [event] });
  }

  return (
    <section aria-label={label} className={cn("grid gap-5", className)}>
      {[...groups.entries()].map(([key, { day, items }]) => (
        <div key={key}>
          <Heading className="mb-2 text-caption font-medium text-muted">{dayLabel(day, now)}</Heading>
          <ol className="grid gap-4">
            {items.map((event) => {
              const when = new Date(event.at);
              return (
                <li key={event.id} className="flex items-start gap-3">
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-sunken text-caption font-medium text-secondary">{initials(event.actor)}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-body text-primary">
                      <span className="font-medium">{event.actor}</span> {event.verb}{" "}
                      {event.object.href
                        ? <a href={event.object.href} className="focus-ring transition-state rounded-item font-medium underline underline-offset-2 hover:text-accent">{event.object.label}</a>
                        : <span className="font-medium">{event.object.label}</span>}
                    </p>
                    {event.detail && <div className="mt-0.5 text-label text-secondary">{event.detail}</div>}
                  </div>
                  <time dateTime={event.at} title={absolute.format(when)} className="shrink-0 text-caption text-muted">{relativeTime(when, now)}</time>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </section>
  );
}
