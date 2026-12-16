import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@di/ui";
import { useState } from "react";
import type { ActivityEvent } from "../activity-feed/activity-feed.tsx";
import type { KpiFigure } from "../kpi-cards/kpi-cards.tsx";
import { DashboardOverview, type DashboardOverviewProps } from "./dashboard-overview.tsx";

const kpis: KpiFigure[] = [
  { id: "rev", label: "Net revenue", value: "$48,200", change: { direction: "up", amount: "12.4%", sentiment: "good" }, comparison: "vs previous 30 days", trend: [32, 35, 34, 39, 41, 40, 46, 48] },
  { id: "orders", label: "Orders", value: "1,284", change: { direction: "up", amount: "4.1%", sentiment: "good" }, comparison: "vs previous 30 days" },
  { id: "refund", label: "Refund rate", value: "3.1%", change: { direction: "up", amount: "0.6 pts", sentiment: "bad" }, comparison: "vs previous 30 days" },
  { id: "delivery", label: "Median delivery", value: "2.4 days", change: { direction: "down", amount: "0.3 days", sentiment: "good" }, comparison: "vs previous 30 days" },
];
const days = Array.from({ length: 30 }, (_, i) => `${i + 1} Nov`);
const wave = (base: number, phase: number) => days.map((_, i) => Math.round(base + Math.sin(i / 3 + phase) * 35 + i * 6));
const activity: ActivityEvent[] = [
  { id: "1", actor: "Priya Nair", verb: "approved", object: { label: "Invoice template" }, at: "2026-11-18T10:05:00" },
  { id: "2", actor: "Tomas Berg", verb: "refunded", object: { label: "Order 5521" }, detail: "$42.00", at: "2026-11-18T08:30:00" },
  { id: "3", actor: "Amara Okafor", verb: "published", object: { label: "Winter price list" }, at: "2026-11-17T15:40:00" },
];

const ready: DashboardOverviewProps = {
  title: "Overview",
  ranges: [{ value: "7d", label: "Last 7 days" }, { value: "30d", label: "Last 30 days" }, { value: "90d", label: "Last 90 days" }],
  range: "30d",
  onRangeChange: () => {},
  kpis: { status: "ready", data: kpis },
  trendTitle: "Orders per day",
  trend: { status: "ready", data: { labels: days, series: [{ id: "now", label: "Last 30 days", values: wave(220, 0) }, { id: "before", label: "Previous 30 days", values: wave(200, 1), comparison: true }] } },
  activity: { status: "ready", data: activity },
  now: new Date("2026-11-18T12:00:00"),
};

function Demo(props: Partial<DashboardOverviewProps>) {
  const [range, setRange] = useState(ready.range);
  return <DashboardOverview {...ready} range={range} onRangeChange={setRange} {...props} />;
}

const meta = {
  title: "Patterns/Dashboard overview",
  component: Demo,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Loading: Story = { args: { kpis: { status: "loading" }, trend: { status: "loading" }, activity: { status: "loading" } } };
export const OnePanelFailed: Story = { args: { trend: { status: "error", onRetry: () => {} } } };
export const AllFailed: Story = { args: { kpis: { status: "error", onRetry: () => {} }, trend: { status: "error", onRetry: () => {} }, activity: { status: "error", onRetry: () => {} } } };
export const QuietActivity: Story = { args: { activity: { status: "ready", data: [] } } };
export const FirstUse: Story = { args: { firstUse: { title: "Connect your store to see numbers", description: "Orders, revenue and activity appear here a few minutes after your first sale.", action: <Button variant="primary">Connect store</Button> } } };
