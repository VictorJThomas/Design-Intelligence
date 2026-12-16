import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./badge.tsx";

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: { children: "Draft" },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};
export const Success: Story = { args: { tone: "success", children: "Paid" } };
export const Warning: Story = { args: { tone: "warning", children: "Due soon" } };
export const Danger: Story = { args: { tone: "danger", children: "Failed" } };
export const Info: Story = { args: { tone: "info", children: "New" } };
export const Accent: Story = { args: { tone: "accent", children: "Beta" } };
export const WithDot: Story = { args: { tone: "success", dot: true, children: "Active" } };
export const AllStates: Story = {
  render: () => (
    <div className="grid gap-3">
      {[false, true].map((dot) => (
        <div key={String(dot)} className="flex flex-wrap gap-2">
          {(["neutral", "success", "warning", "danger", "info", "accent"] as const).map((tone) => <Badge key={tone} tone={tone} dot={dot}>{tone}</Badge>)}
        </div>
      ))}
    </div>
  ),
};
