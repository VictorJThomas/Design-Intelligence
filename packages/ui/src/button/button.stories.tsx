import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";
import { Button } from "./button.tsx";

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Create project" },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { variant: "primary" } };
export const Secondary: Story = {};
export const Ghost: Story = { args: { variant: "ghost" } };
export const Danger: Story = { args: { variant: "danger", children: "Delete project" } };
export const WithIcon: Story = { args: { icon: <Plus aria-hidden /> } };
export const Loading: Story = { args: { variant: "primary", loading: true } };
export const Unavailable: Story = { args: { variant: "primary", unavailableReason: "You need the Admin role to create projects" } };
export const AllStates: Story = {
  render: () => (
    <div className="grid gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex flex-wrap items-center gap-3">
          <Button size={size} variant="primary">Save changes</Button>
          <Button size={size}>Cancel</Button>
          <Button size={size} variant="ghost">Skip</Button>
          <Button size={size} variant="danger">Delete</Button>
          <Button size={size} variant="primary" loading>Save changes</Button>
          <Button size={size} unavailableReason="Nothing to undo">Undo</Button>
        </div>
      ))}
    </div>
  ),
};
