import { cn, Skeleton, SkeletonGroup } from "@di/ui";
import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import type { ReactNode } from "react";

export interface KpiChange {
  direction: "up" | "down" | "flat";
  /** Formatted amount, for example "12.4%". The direction is written out beside it. */
  amount: string;
  /** What the change means. The caller decides: a rise in churn is bad, a rise in revenue is good. */
  sentiment: "good" | "bad" | "neutral";
}

export interface KpiFigure {
  id: string;
  label: string;
  /** Formatted value. null shows that no data exists, rather than a misleading zero. */
  value: string | null;
  change?: KpiChange;
  /** What the change is measured against, for example "vs previous 30 days". */
  comparison?: string;
  /** Recent values, oldest first. Drawn as a small line with no axes. */
  trend?: number[];
}

export interface KpiCardsProps {
  figures: KpiFigure[];
  /** Names the group for assistive technology. */
  label?: string;
  /** Makes the first figure larger and twice as wide. */
  featured?: boolean;
  loading?: boolean;
  className?: string;
}

const words = { up: "Up", down: "Down", flat: "No change" } as const;
const icons = { up: ArrowUp, down: ArrowDown, flat: Minus } as const;
const tones = { good: "text-status-success-text", bad: "text-status-danger-text", neutral: "text-secondary" } as const;
const meaning = { good: "favourable", bad: "unfavourable", neutral: "neutral" } as const;
const columns = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5", 6: "lg:grid-cols-6" } as const;

function Sparkline({ values }: { values: number[] }) {
  if (values.length < 2) return null;
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;
  const points = values.map((v, i) => `${(i / (values.length - 1)) * 72},${22 - ((v - min) / span) * 20}`).join(" ");
  return (
    <svg aria-hidden viewBox="0 0 72 24" className="h-6 w-18 shrink-0 overflow-visible">
      <polyline points={points} fill="none" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="stroke-data-1" />
    </svg>
  );
}

function Change({ change }: { change: KpiChange }): ReactNode {
  const Icon = icons[change.direction];
  return (
    <span className={cn("inline-flex items-center gap-1 font-medium", tones[change.sentiment])}>
      <Icon aria-hidden className="size-3.5" />
      {change.direction === "flat" ? words.flat : `${words[change.direction]} ${change.amount}`}
      <span className="sr-only">, {meaning[change.sentiment]}</span>
    </span>
  );
}

export function KpiCards({ figures, label = "Key figures", featured = false, loading = false, className }: KpiCardsProps) {
  const count = loading ? 4 : figures.length;
  const cols = columns[Math.min(6, Math.max(3, featured ? count + 1 : count)) as keyof typeof columns];
  return (
    <section aria-label={label} className={cn("overflow-hidden rounded-card border border-subtle bg-surface", className)}>
      {loading ? (
        <SkeletonGroup label="Loading key figures" className={cn("-ms-px -mt-px grid grid-cols-2", cols)}>
          {Array.from({ length: count }, (_, i) => (
            <div key={i} className="grid gap-3 border-s border-t border-subtle p-gutter">
              <Skeleton shape="text" className="w-1/2" />
              <Skeleton className="h-7 w-2/3" />
              <Skeleton shape="text" className="w-3/4" />
            </div>
          ))}
        </SkeletonGroup>
      ) : (
        <dl className={cn("-ms-px -mt-px grid grid-cols-2", cols)}>
          {figures.map((figure, index) => {
            const big = featured && index === 0;
            return (
              <div key={figure.id} className={cn("grid content-start gap-1 border-s border-t border-subtle p-gutter", big && "col-span-2")}>
                <dt className="text-label text-secondary">{figure.label}</dt>
                <dd className="flex items-end justify-between gap-3">
                  <span className={cn("font-semibold tabular-nums text-primary", big ? "text-section" : "text-heading")}>
                    {figure.value ?? <><span aria-hidden>–</span><span className="sr-only">No data</span></>}
                  </span>
                  {figure.trend && <Sparkline values={figure.trend} />}
                </dd>
                {(figure.change || figure.comparison) && (
                  <dd className="flex flex-wrap items-center gap-x-2 text-caption text-muted">
                    {figure.change && <Change change={figure.change} />}
                    {figure.comparison && <span>{figure.comparison}</span>}
                  </dd>
                )}
              </div>
            );
          })}
        </dl>
      )}
    </section>
  );
}
