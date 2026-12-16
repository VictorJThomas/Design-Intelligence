import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/button.tsx";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "./popover.tsx";

const meta = { title: "Components/Popover" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const form = (
  <form className="grid gap-3">
    <label className="grid gap-1 text-label text-secondary">
      Status
      <select className="h-control-md rounded-control border border-input-border bg-input-bg px-2 text-body text-primary">
        <option>Open</option><option>Closed</option>
      </select>
    </label>
    <div className="flex justify-end gap-2">
      <PopoverClose asChild><Button size="sm">Cancel</Button></PopoverClose>
      <PopoverClose asChild><Button size="sm" variant="primary">Apply</Button></PopoverClose>
    </div>
  </form>
);

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild><Button>Filters</Button></PopoverTrigger>
      <PopoverContent title="Filter results">{form}</PopoverContent>
    </Popover>
  ),
};
export const OpenByDefault: Story = {
  render: () => (
    <div className="h-80">
      <Popover defaultOpen>
        <PopoverTrigger asChild><Button>Filters</Button></PopoverTrigger>
        <PopoverContent title="Filter results">{form}</PopoverContent>
      </Popover>
    </div>
  ),
};
export const WithoutVisibleTitle: Story = {
  render: () => (
    <div className="h-48">
      <Popover defaultOpen>
        <PopoverTrigger asChild><Button>Note</Button></PopoverTrigger>
        <PopoverContent aria-label="Quick note"><p>Notes are saved as you type.</p></PopoverContent>
      </Popover>
    </div>
  ),
};
