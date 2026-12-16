import type { Meta, StoryObj } from "@storybook/react-vite";
import { Archive } from "lucide-react";
import { Button } from "../button/button.tsx";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip.tsx";

const meta = { title: "Components/Tooltip" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild><Button>Archive</Button></TooltipTrigger>
        <TooltipContent>Moves it out of the inbox</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};
export const OpenByDefault: Story = {
  render: () => (
    <div className="p-16">
      <TooltipProvider>
        <Tooltip defaultOpen>
          <TooltipTrigger asChild><Button icon={<Archive aria-hidden />}>Archive</Button></TooltipTrigger>
          <TooltipContent>Moves it out of the inbox</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  ),
};
// One story per side: opening a tooltip closes any other, so several cannot be shown together.
const onSide = (side: "right" | "bottom" | "left"): Story => ({
  render: () => (
    <TooltipProvider>
      <div className="flex justify-center p-16">
        <Tooltip defaultOpen>
          <TooltipTrigger asChild><Button>Export</Button></TooltipTrigger>
          <TooltipContent side={side}>CSV file</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  ),
});
export const Right: Story = onSide("right");
export const Bottom: Story = onSide("bottom");
export const Left: Story = onSide("left");
