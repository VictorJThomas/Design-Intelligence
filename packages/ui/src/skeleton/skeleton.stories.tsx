import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton, SkeletonGroup } from "./skeleton.tsx";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Block: Story = { args: { className: "h-24 w-64" } };
export const Text: Story = { args: { shape: "text", className: "w-64" } };
export const Circle: Story = { args: { shape: "circle", className: "size-12" } };
export const CardPlaceholder: Story = {
  render: () => (
    <SkeletonGroup label="Loading project" className="flex w-80 items-center gap-3">
      <Skeleton shape="circle" className="size-12 shrink-0" />
      <div className="grid flex-1 gap-2"><Skeleton shape="text" /><Skeleton shape="text" className="w-2/3" /></div>
    </SkeletonGroup>
  ),
};
export const AllStates: Story = {
  render: () => (
    <SkeletonGroup className="grid w-80 gap-3">
      <Skeleton className="h-24" />
      <Skeleton shape="text" />
      <Skeleton shape="text" className="w-2/3" />
      <Skeleton shape="circle" className="size-10" />
    </SkeletonGroup>
  ),
};
