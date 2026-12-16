import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "../input/input.tsx";
import { Textarea } from "../textarea/textarea.tsx";
import { Field } from "./field.tsx";

const meta = {
  title: "Components/Field",
  component: Field,
  args: { label: "Email", children: <Input type="email" placeholder="you@company.com" /> },
} satisfies Meta<typeof Field>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithDescription: Story = { args: { description: "We send receipts here." } };
export const Required: Story = { args: { required: true } };
export const Optional: Story = { args: { optional: true } };
export const WithError: Story = { args: { required: true, error: "Enter an email address like name@company.com" } };
export const AllStates: Story = {
  render: () => (
    <div className="grid max-w-sm gap-6">
      <Field label="Email" description="We send receipts here."><Input /></Field>
      <Field label="Name" required><Input /></Field>
      <Field label="Company" optional><Input /></Field>
      <Field label="Email" required error="Enter an email address like name@company.com"><Input defaultValue="ada@" /></Field>
      <Field label="Notes" description="Visible to your team." error="Notes are limited to 500 characters"><Textarea /></Field>
    </div>
  ),
};
