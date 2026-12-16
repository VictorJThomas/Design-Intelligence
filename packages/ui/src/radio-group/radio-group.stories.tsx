import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field } from "../field/field.tsx";
import { RadioGroup, RadioGroupItem } from "./radio-group.tsx";

const items = (
  <>
    <RadioGroupItem value="email" label="Email" description="Arrives within a minute." />
    <RadioGroupItem value="sms" label="Text message" />
    <RadioGroupItem value="post" label="Post" unavailableReason="Not available in your region" />
  </>
);

const meta = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  args: { "aria-label": "Contact method", defaultValue: "email", children: items },
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = {};
export const Horizontal: Story = { args: { orientation: "horizontal" } };
export const InField: Story = {
  render: () => <Field label="Contact method" description="Pick one." error="Choose how we reach you" required><RadioGroup>{items}</RadioGroup></Field>,
};
export const AllStates: Story = {
  render: () => (
    <div className="grid gap-6">
      <RadioGroup aria-label="Vertical" defaultValue="email">{items}</RadioGroup>
      <RadioGroup aria-label="Horizontal" orientation="horizontal" defaultValue="sms">{items}</RadioGroup>
      <RadioGroup aria-label="Nothing chosen">{items}</RadioGroup>
    </div>
  ),
};
