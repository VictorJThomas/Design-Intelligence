import type { Meta, StoryObj } from "@storybook/react-vite";
import { Search } from "lucide-react";
import { Field } from "../field/field.tsx";
import { Input } from "./input.tsx";

const meta = {
  title: "Components/Input",
  component: Input,
  args: { "aria-label": "Name", placeholder: "Ada Lovelace" },
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithSlots: Story = { args: { "aria-label": "Search", placeholder: "Search", leading: <Search aria-hidden />, trailing: <span className="text-label">⌘K</span> } };
export const Numeric: Story = { args: { "aria-label": "Amount", numeric: true, defaultValue: "1,240.00", leading: <span>$</span> } };
export const Invalid: Story = { args: { invalid: true, defaultValue: "ada@" } };
export const Unavailable: Story = { args: { defaultValue: "Team plan", unavailableReason: "Managed by your administrator" } };
export const InField: Story = {
  render: () => <Field label="Email" description="We send receipts here." error="Enter a valid email" required><Input type="email" defaultValue="ada@" /></Field>,
};
export const AllStates: Story = {
  render: () => (
    <div className="grid max-w-sm gap-4">
      {(["sm", "md", "lg"] as const).map((size) => <Input key={size} size={size} aria-label={size} placeholder={`Size ${size}`} />)}
      <Input aria-label="Filled" defaultValue="Ada Lovelace" />
      <Input aria-label="Invalid" invalid defaultValue="ada@" />
      <Input aria-label="Amount" numeric defaultValue="1,240.00" leading={<span>$</span>} />
      <Input aria-label="Unavailable" defaultValue="Team plan" unavailableReason="Managed by your administrator" />
    </div>
  ),
};
