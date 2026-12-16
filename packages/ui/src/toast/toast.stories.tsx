import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/button.tsx";
import { Toaster, toast } from "./toast.tsx";

const meta = {
  title: "Components/Toast",
  decorators: [(Story) => <><Toaster /><Story /></>],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = { render: () => <Button onClick={() => toast.success("Changes saved")}>Save</Button> };
export const Undo: Story = { render: () => <Button onClick={() => toast.undo("Moved to trash", () => toast.message("Restored"))}>Move to trash</Button> };
export const ErrorPersists: Story = { render: () => <Button onClick={() => toast.error("Upload failed", { description: "The file is larger than 25 MB." })}>Upload</Button> };
export const VisibleOnLoad: Story = {
  render: () => <Button onClick={() => toast.undo("Moved to trash", () => {})}>Move to trash</Button>,
  play: () => { toast.undo("Moved to trash", () => {}, { duration: Infinity }); },
};
