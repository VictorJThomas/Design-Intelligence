import type { Meta, StoryObj } from "@storybook/react-vite";
import { TrendChart } from "./trend-chart.tsx";

const days = Array.from({ length: 30 }, (_, i) => `${i + 1} Nov`);
const wave = (base: number, amp: number, phase: number) => days.map((_, i) => Math.round(base + Math.sin(i / 3 + phase) * amp + i * 6));

const meta = {
  title: "Patterns/Trend chart",
  component: TrendChart,
  parameters: { layout: "padded" },
  args: {
    title: "Orders per day",
    description: "Completed orders, last 30 days",
    labels: days,
    series: [
      { id: "now", label: "Last 30 days", values: wave(220, 40, 0) },
      { id: "before", label: "Previous 30 days", values: wave(200, 35, 1), comparison: true },
    ],
  },
} satisfies Meta<typeof TrendChart>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {};
export const Bars: Story = { args: { type: "bar", labels: days.slice(0, 12), series: [{ id: "a", label: "Orders", values: wave(220, 40, 0).slice(0, 12) }, { id: "b", label: "Previous period", values: wave(200, 35, 1).slice(0, 12), comparison: true }] } };
export const ThreeSeries: Story = {
  args: { title: "Orders by channel", series: [
    { id: "web", label: "Web", values: wave(120, 20, 0) }, { id: "app", label: "App", values: wave(80, 25, 2) }, { id: "store", label: "Store", values: wave(40, 10, 4) },
  ] },
};
export const WithGap: Story = { args: { series: [{ id: "now", label: "Orders", values: wave(220, 40, 0).map((v, i) => (i >= 12 && i <= 15 ? null : v)) }] } };
export const AsTable: Story = { args: { defaultView: "table", labels: days.slice(0, 7), series: [{ id: "now", label: "Orders", values: wave(220, 40, 0).slice(0, 7) }] } };
export const Loading: Story = { args: { loading: true } };
export const Empty: Story = { args: { labels: [], series: [] } };
export const Narrow: Story = { decorators: [(Story) => <div className="max-w-sm"><Story /></div>] };
