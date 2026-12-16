import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bold, Trash2 } from "lucide-react";
import { IconButton } from "./icon-button.tsx";

const meta = {
  title: "Components/IconButton",
  component: IconButton,
  args: { label: "Bold", children: <Bold aria-hidden /> },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Ghost: Story = {};
export const Secondary: Story = { args: { variant: "secondary" } };
export const Pressed: Story = { args: { pressed: true, variant: "secondary" } };
export const Loading: Story = { args: { loading: true } };
export const Unavailable: Story = { args: { label: "Delete", children: <Trash2 aria-hidden />, unavailableReason: "Select an item first" } };
export const AllStates: Story = {
  render: () => (
    <div className="grid gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex items-center gap-3">
          <IconButton size={size} label="Bold"><Bold aria-hidden /></IconButton>
          <IconButton size={size} label="Bold" variant="secondary"><Bold aria-hidden /></IconButton>
          <IconButton size={size} label="Bold" variant="secondary" pressed><Bold aria-hidden /></IconButton>
          <IconButton size={size} label="Save" loading><Bold aria-hidden /></IconButton>
          <IconButton size={size} label="Delete" unavailableReason="Select an item first"><Trash2 aria-hidden /></IconButton>
        </div>
      ))}
    </div>
  ),
};
