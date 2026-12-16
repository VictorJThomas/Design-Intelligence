import type { Meta, StoryObj } from "@storybook/react-vite";
import { KpiCards, type KpiFigure } from "./kpi-cards.tsx";

const figures: KpiFigure[] = [
  { id: "rev", label: "Net revenue", value: "$48,200", change: { direction: "up", amount: "12.4%", sentiment: "good" }, comparison: "vs previous 30 days", trend: [32, 35, 34, 39, 41, 40, 46, 48] },
  { id: "orders", label: "Orders", value: "1,284", change: { direction: "up", amount: "4.1%", sentiment: "good" }, comparison: "vs previous 30 days", trend: [9, 8, 10, 11, 10, 12, 13] },
  { id: "refund", label: "Refund rate", value: "3.1%", change: { direction: "up", amount: "0.6 pts", sentiment: "bad" }, comparison: "vs previous 30 days", trend: [2, 2.2, 2.1, 2.6, 2.8, 3.1] },
  { id: "delivery", label: "Median delivery time", value: "2.4 days", change: { direction: "down", amount: "0.3 days", sentiment: "good" }, comparison: "vs previous 30 days" },
];

const meta = {
  title: "Patterns/KPI cards",
  component: KpiCards,
  parameters: { layout: "padded" },
  args: { figures },
} satisfies Meta<typeof KpiCards>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const FirstFigureDominant: Story = { args: { featured: true } };
export const ThreeFigures: Story = { args: { figures: figures.slice(0, 3) } };
export const WithoutComparison: Story = { args: { figures: figures.map(({ comparison: _c, trend: _t, ...rest }) => rest) } };
export const NoDataForOne: Story = { args: { figures: [...figures.slice(0, 3), { id: "nps", label: "Satisfaction", value: null }] } };
export const Loading: Story = { args: { loading: true } };
