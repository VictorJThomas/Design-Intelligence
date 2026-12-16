import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./checkbox.tsx";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  args: { label: "Email me product updates" },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Indeterminate: Story = { args: { checked: "indeterminate", label: "Select all" } };
export const WithDescription: Story = { args: { description: "At most one email a week." } };
export const Unavailable: Story = { args: { label: "Share publicly", unavailableReason: "Your plan does not allow public sharing" } };
export const AllStates: Story = {
  render: () => (
    <div className="grid max-w-sm gap-4">
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Indeterminate" checked="indeterminate" />
      <Checkbox label="With description" description="At most one email a week." defaultChecked />
      <Checkbox label="Unavailable" unavailableReason="Your plan does not allow public sharing" />
      <Checkbox aria-label="No visible label" />
    </div>
  ),
};
