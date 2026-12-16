import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field } from "../field/field.tsx";
import { Select, SelectGroup, SelectOption } from "./select.tsx";

const options = (
  <>
    <SelectGroup label="Plans">
      <SelectOption value="free" label="Free" description="For trying things out" />
      <SelectOption value="team" label="Team" description="Shared workspaces" />
    </SelectGroup>
    <SelectGroup label="Other">
      <SelectOption value="custom" label="Custom" />
    </SelectGroup>
  </>
);

const meta = {
  title: "Components/Select",
  component: Select,
  args: { "aria-label": "Plan", placeholder: "Choose a plan", children: options },
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithValue: Story = { args: { defaultValue: "team" } };
export const Invalid: Story = { args: { invalid: true } };
export const Unavailable: Story = { args: { defaultValue: "free", unavailableReason: "Contact sales to change plan" } };
export const InField: Story = {
  render: () => <Field label="Plan" description="Billed monthly." error="Choose a plan" required><Select placeholder="Choose a plan">{options}</Select></Field>,
};
export const AllStates: Story = {
  render: () => (
    <div className="grid max-w-sm gap-4">
      {(["sm", "md", "lg"] as const).map((size) => <Select key={size} size={size} aria-label={size} placeholder={`Size ${size}`}>{options}</Select>)}
      <Select aria-label="Chosen" defaultValue="team">{options}</Select>
      <Select aria-label="Invalid" invalid placeholder="Invalid">{options}</Select>
      <Select aria-label="Unavailable" defaultValue="free" unavailableReason="Contact sales to change plan">{options}</Select>
    </div>
  ),
};
