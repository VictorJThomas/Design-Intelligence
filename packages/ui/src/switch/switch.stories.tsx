import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "./switch.tsx";

const meta = {
  title: "Components/Switch",
  component: Switch,
  args: { label: "Desktop notifications" },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const WithDescription: Story = { args: { description: "Alerts appear even when the tab is closed." } };
export const Pending: Story = { args: { pending: true, defaultChecked: true } };
export const Unavailable: Story = { args: { label: "Single sign-on", unavailableReason: "Available on the Enterprise plan" } };
export const AllStates: Story = {
  render: () => (
    <div className="grid max-w-sm gap-4">
      <Switch label="Off" />
      <Switch label="On" defaultChecked />
      <Switch label="With description" description="Alerts appear even when the tab is closed." />
      <Switch label="Saving" pending defaultChecked />
      <Switch label="Unavailable" unavailableReason="Available on the Enterprise plan" />
    </div>
  ),
};
