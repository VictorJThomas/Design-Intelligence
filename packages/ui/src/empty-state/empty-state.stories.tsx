import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/button.tsx";
import { EmptyState } from "./empty-state.tsx";

const meta = {
  title: "Components/EmptyState",
  component: EmptyState,
  args: { title: "Nothing here" },
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const FirstUse: Story = {
  args: {
    variant: "first-use", title: "No projects yet",
    description: "Projects group your files and teammates. Create one to get started.",
    actions: <><Button variant="primary">New project</Button><Button variant="ghost">Import</Button></>,
  },
};
export const NoResults: Story = {
  args: {
    variant: "no-results", title: "No projects match \"invoice\"",
    description: "Check the spelling or remove a filter.",
    actions: <Button>Clear filters</Button>,
  },
};
export const LoadFailed: Story = {
  args: {
    variant: "error", title: "Projects did not load",
    description: "The server did not respond. Your data is safe.",
    actions: <Button variant="primary">Try again</Button>,
  },
};
export const AllStates: Story = {
  render: () => (
    <div className="grid gap-8 md:grid-cols-3">
      <EmptyState variant="first-use" title="No projects yet" description="Create one to get started." actions={<Button variant="primary">New project</Button>} />
      <EmptyState variant="no-results" title="No matches" description="Remove a filter." actions={<Button>Clear filters</Button>} />
      <EmptyState variant="error" title="Did not load" description="The server did not respond." actions={<Button variant="primary">Try again</Button>} />
    </div>
  ),
};
