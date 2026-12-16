import {
  Button, cn, EmptyState, Skeleton, SkeletonGroup, Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@di/ui";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export interface TrendSeries {
  id: string;
  label: string;
  /** One value per label. null leaves a gap. */
  values: (number | null)[];
  /** The earlier period, drawn dashed (lines) or lighter (bars) so it reads without hue. */
  comparison?: boolean;
}

export interface TrendChartProps {
  title: string;
  description?: string;
  type?: "line" | "bar";
  /** X axis categories, for example days. Same length as every series. */
  labels: string[];
  /** One to three series. Colours come from data-1 to data-3 in order; comparison series use no hue. */
  series: TrendSeries[];
  /** Formats values in the readout and table. */
  format?: (value: number) => string;
  /** Formats y axis ticks. Defaults to compact numbers. */
  formatTick?: (value: number) => string;
  height?: number;
  loading?: boolean;
  defaultView?: "chart" | "table";
  className?: string;
}

const strokes = ["stroke-data-1", "stroke-data-2", "stroke-data-3"] as const;
const fills = ["fill-data-1", "fill-data-2", "fill-data-3"] as const;
const margin = { top: 8, right: 8, bottom: 24, left: 44 } as const;
const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const full = new Intl.NumberFormat("en");

/** Ticks on 1, 2 or 5 steps that cover 0 to max. */
export function niceTicks(max: number, target = 4): number[] {
  if (max <= 0) return [0, 1];
  const raw = max / target;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 5, 10].find((m) => m * magnitude >= raw) ?? 10) * magnitude;
  return Array.from({ length: Math.ceil(max / step) + 1 }, (_, i) => +(i * step).toFixed(10));
}

/** Straight segments; a null value breaks the line instead of bridging the gap. */
function linePath(values: (number | null)[], x: (i: number) => number, y: (v: number) => number): string {
  const runs: string[][] = [[]];
  values.forEach((v, i) => {
    if (v === null) runs.push([]);
    else runs[runs.length - 1]?.push(`${x(i)},${y(v)}`);
  });
  return runs.filter((run) => run.length > 0).map((run) => `M${run.join("L")}`).join("");
}

function useWidth(fallback: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(fallback);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => {
      const next = node.getBoundingClientRect().width;
      if (next > 0) setWidth(Math.round(next));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

function Swatch({ type, comparison, index }: { type: "line" | "bar"; comparison: boolean; index: number }) {
  return (
    <svg aria-hidden viewBox="0 0 20 8" className="h-2 w-5 shrink-0">
      {type === "line" ? (
        <line x1="0" y1="4" x2="20" y2="4" strokeWidth={2} strokeDasharray={comparison ? "4 3" : undefined} className={comparison ? "stroke-current text-muted" : strokes[index]} />
      ) : (
        <rect x="4" y="0" width="12" height="8" rx="1.5" className={comparison ? "fill-current text-muted opacity-45" : fills[index]} />
      )}
    </svg>
  );
}

export function TrendChart({
  title, description, type = "line", labels, series, format = (v) => full.format(v), formatTick = (v) => compact.format(v),
  height = 240, loading = false, defaultView = "chart", className,
}: TrendChartProps) {
  const id = useId();
  const [view, setView] = useState(defaultView);
  const [active, setActive] = useState<number | null>(null);
  const [ref, width] = useWidth(640);

  const shown = series.slice(0, 3);
  const mainIndex = new Map(shown.filter((s) => !s.comparison).map((s, i) => [s.id, i]));
  const n = labels.length;
  const max = Math.max(0, ...shown.flatMap((s) => s.values.filter((v): v is number => v !== null)));
  const ticks = niceTicks(max);
  const top = ticks[ticks.length - 1] ?? 1;
  const plot = { w: Math.max(40, width - margin.left - margin.right), h: height - margin.top - margin.bottom };
  const band = plot.w / Math.max(n, 1);
  const x = (i: number) => margin.left + (type === "bar" ? band * (i + 0.5) : n > 1 ? (plot.w * i) / (n - 1) : plot.w / 2);
  const y = (v: number) => margin.top + plot.h - (v / top) * plot.h;
  const labelStep = Math.max(1, Math.ceil(n / Math.max(1, Math.floor(plot.w / 72))));

  const move = (delta: number | "start" | "end") => setActive((current) => {
    if (delta === "start") return 0;
    if (delta === "end") return n - 1;
    return Math.min(n - 1, Math.max(0, (current ?? (delta > 0 ? -1 : n)) + delta));
  });
  const onKeyDown = (event: KeyboardEvent) => {
    const map: Record<string, number | "start" | "end"> = { ArrowRight: 1, ArrowLeft: -1, Home: "start", End: "end" };
    const action = map[event.key];
    if (action !== undefined) {
      event.preventDefault();
      move(action);
    } else if (event.key === "Escape") setActive(null);
  };
  const onPointerMove = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = event.clientX - rect.left - margin.left;
    const index = type === "bar" ? Math.floor(px / band) : Math.round((px / plot.w) * (n - 1));
    setActive(index >= 0 && index < n ? index : null);
  };

  const readout = active === null
    ? "Hover or focus the chart, then use the arrow keys to read values."
    : `${labels[active]}: ${shown.map((s) => `${s.label} ${s.values[active] == null ? "no data" : format(s.values[active])}`).join(", ")}`;

  return (
    <section aria-labelledby={`${id}-title`} className={cn("grid grid-cols-1 gap-3 rounded-card border border-subtle bg-surface p-gutter", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 id={`${id}-title`} className="text-title text-primary">{title}</h3>
          {description && <p className="text-label text-secondary">{description}</p>}
        </div>
        {!loading && n > 0 && (
          <Button size="sm" onClick={() => setView(view === "chart" ? "table" : "chart")}>
            {view === "chart" ? "View as table" : "View as chart"}
          </Button>
        )}
      </div>

      {loading ? (
        <SkeletonGroup label={`Loading ${title}`}><Skeleton className="w-full" style={{ height }} /></SkeletonGroup>
      ) : n === 0 ? (
        <EmptyState title="No data for this period" description="Try a longer date range." headingLevel={3} media={null} className="py-8" />
      ) : view === "table" ? (
        <Table label={`${title} as a table`} stickyHeader={false} regionClassName="max-h-80">
          <TableHeader>
            <TableRow>
              <TableHead>Period</TableHead>
              {shown.map((s) => <TableHead key={s.id} numeric>{s.label}</TableHead>)}
            </TableRow>
          </TableHeader>
          <TableBody>
            {labels.map((label, i) => (
              <TableRow key={label}>
                <TableCell>{label}</TableCell>
                {shown.map((s) => <TableCell key={s.id} numeric>{s.values[i] == null ? "No data" : format(s.values[i])}</TableCell>)}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <>
          <p id={`${id}-readout`} aria-live="polite" className="min-h-5 text-label tabular-nums text-secondary">{readout}</p>
          <div ref={ref} className="w-full overflow-x-clip">
            <div
              role="slider"
              tabIndex={0}
              aria-roledescription="chart"
              aria-valuemin={0}
              aria-valuemax={n - 1}
              aria-valuenow={active ?? 0}
              aria-valuetext={readout}
              aria-orientation="horizontal"
              aria-label={`${title}. ${type === "bar" ? "Bar" : "Line"} chart.`}
              onKeyDown={onKeyDown}
              onBlur={() => setActive(null)}
              className="focus-ring rounded-item"
            >
              <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="presentation" onPointerMove={onPointerMove} onPointerLeave={() => setActive(null)} className="block touch-pan-y">
                {ticks.map((t) => (
                  <g key={t}>
                    <line x1={margin.left} x2={width - margin.right} y1={y(t)} y2={y(t)} strokeWidth={1} style={{ stroke: "var(--border-subtle)" }} />
                    <text x={margin.left - 8} y={y(t)} textAnchor="end" dominantBaseline="middle" className="fill-current text-caption tabular-nums text-muted">{formatTick(t)}</text>
                  </g>
                ))}
                {labels.map((label, i) => i % labelStep === 0 && (
                  <text key={label} x={x(i)} y={height - 6} textAnchor="middle" className="fill-current text-caption text-muted">{label}</text>
                ))}
                {active !== null && (type === "bar"
                  ? <rect x={x(active) - band / 2} y={margin.top} width={band} height={plot.h} className="fill-current text-secondary opacity-10" />
                  : <line x1={x(active)} x2={x(active)} y1={margin.top} y2={margin.top + plot.h} strokeWidth={1} className="stroke-current text-muted" />)}
                {type === "line" ? shown.map((s) => {
                  const index = mainIndex.get(s.id) ?? 0;
                  const path = linePath(s.values, x, y);
                  return (
                    <g key={s.id}>
                      <path d={path} fill="none" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={s.comparison ? "5 4" : undefined} className={s.comparison ? "stroke-current text-muted" : strokes[index]} />
                      {active !== null && s.values[active] != null && (
                        <circle cx={x(active)} cy={y(s.values[active])} r={4} strokeWidth={2} style={{ fill: "var(--bg-surface)" }} className={s.comparison ? "stroke-current text-muted" : strokes[index]} />
                      )}
                    </g>
                  );
                }) : shown.map((s, si) => {
                  const barW = Math.max(2, Math.min(32, (band * 0.7) / shown.length));
                  const index = mainIndex.get(s.id) ?? 0;
                  return (
                    <g key={s.id}>
                      {s.values.map((v, i) => v === null ? null : (
                        <rect
                          key={labels[i]} x={x(i) - (barW * shown.length) / 2 + si * barW} y={y(v)} width={Math.max(1, barW - 1)} height={Math.max(0, margin.top + plot.h - y(v))} rx={2}
                          className={s.comparison ? "fill-current text-muted opacity-45" : fills[index]}
                        />
                      ))}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-label text-secondary">
            {shown.map((s) => (
              <li key={s.id} className="flex items-center gap-2">
                <Swatch type={type} comparison={Boolean(s.comparison)} index={mainIndex.get(s.id) ?? 0} />
                {s.label}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
