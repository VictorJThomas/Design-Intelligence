import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field } from "../field/field.tsx";
import { Textarea } from "./textarea.tsx";

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  args: { "aria-label": "Notes", placeholder: "Write a note" },
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AutoGrow: Story = { args: { minRows: 2, maxRows: 6, defaultValue: "Type more lines and the field grows,\nup to six rows,\nthen scrolls.\n\n\n" } };
export const Invalid: Story = { args: { invalid: true, defaultValue: "Too short" } };
export const Unavailable: Story = { args: { defaultValue: "This project is archived.", unavailableReason: "Archived projects are read-only" } };
export const InField: Story = { render: () => <Field label="Bio" description="Shown on your profile." error="Keep it under 280 characters"><Textarea /></Field> };
export const AllStates: Story = {
  render: () => (
    <div className="grid max-w-sm gap-4">
      <Textarea aria-label="Empty" placeholder="Empty" />
      <Textarea aria-label="Filled" defaultValue="Filled" />
      <Textarea aria-label="Invalid" invalid defaultValue="Invalid" />
      <Textarea aria-label="Unavailable" defaultValue="Unavailable" unavailableReason="Archived projects are read-only" />
    </div>
  ),
};
