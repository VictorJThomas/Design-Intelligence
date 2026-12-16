import { Button, EmptyState, Select, SelectOption, cn } from "@di/ui";
import type { ReactNode } from "react";
import { ActivityFeed, type ActivityEvent } from "../activity-feed/activity-feed.tsx";
import { KpiCards, type KpiFigure } from "../kpi-cards/kpi-cards.tsx";
import { TrendChart, type TrendChartProps } from "../trend-chart/trend-chart.tsx";

/** A panel loads, fails or has data on its own, so one failure never blanks the page. */
export type PanelState<T> =
  | { status: "loading" }
  | { status: "ready"; data: T }
  | { status: "error"; onRetry: () => void };

export interface DateRangeOption { value: string; label: string }

export interface DashboardOverviewProps {
  /** Names the page region and the visually hidden heading that anchors the panel headings. */
  title: string;
  /** One range for every panel. */
  ranges: DateRangeOption[];
  range: string;
  onRangeChange: (range: string) => void;
  kpis: PanelState<KpiFigure[]>;
  trendTitle: string;
  trend: PanelState<Omit<TrendChartProps, "title" | "loading">>;
  activity: PanelState<ActivityEvent[]>;
  /** Shown instead of the panels for an account with no data yet. */
  firstUse?: { title: string; description: ReactNode; action: ReactNode };
  featured?: boolean;
  now?: Date;
  className?: string;
}

function PanelError({ name, onRetry, bare = false }: { name: string; onRetry: () => void; bare?: boolean }) {
  return (
    <div className={cn("h-full", !bare && "rounded-card border border-subtle bg-surface")}>
      <EmptyState
        variant="error"
        title={`${name} did not load`}
        description="The rest of the page is unaffected."
        headingLevel={3}
        className="py-8"
        actions={<Button aria-label={`Try again: ${name}`} onClick={onRetry}>Try again</Button>}
      />
    </div>
  );
}

export function DashboardOverview({
  title, ranges, range, onRangeChange, kpis, trendTitle, trend, activity, firstUse, featured = true, now, className,
}: DashboardOverviewProps) {
  if (firstUse) {
    return (
      <section aria-label={title} className={cn("p-gutter", className)}>
        <h2 className="sr-only">{title}</h2>
        <div className="rounded-card border border-subtle bg-surface">
          <EmptyState variant="first-use" title={firstUse.title} description={firstUse.description} actions={firstUse.action} headingLevel={3} className="py-16" />
        </div>
      </section>
    );
  }
  return (
    <section aria-label={title} className={cn("grid gap-gutter p-gutter", className)}>
      <h2 className="sr-only">{title}</h2>
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-44">
          <Select aria-label="Date range" size="sm" value={range} onValueChange={onRangeChange}>
            {ranges.map((option) => <SelectOption key={option.value} value={option.value} label={option.label} />)}
          </Select>
        </div>
        <p className="text-label text-secondary">Applies to every panel on this page</p>
      </div>

      {kpis.status === "error" ? <PanelError name="Key figures" onRetry={kpis.onRetry} />
        : <KpiCards figures={kpis.status === "ready" ? kpis.data : []} loading={kpis.status === "loading"} featured={featured} />}

      <div className="grid items-stretch gap-gutter lg:grid-cols-3">
        <div className="grid lg:col-span-2">
          {trend.status === "error" ? <PanelError name={trendTitle} onRetry={trend.onRetry} />
            : trend.status === "loading" ? <TrendChart className="h-full" title={trendTitle} labels={[]} series={[]} loading />
            : <TrendChart className="h-full" title={trendTitle} {...trend.data} />}
        </div>
        <section aria-labelledby="overview-activity" className="rounded-card border border-subtle bg-surface p-gutter">
          <h3 id="overview-activity" className="mb-3 text-title text-primary">Recent activity</h3>
          {activity.status === "error" ? <PanelError bare name="Recent activity" onRetry={activity.onRetry} />
            : <ActivityFeed events={activity.status === "ready" ? activity.data : []} loading={activity.status === "loading"} headingLevel={4} {...(now ? { now } : {})} />}
        </section>
      </div>
    </section>
  );
}
