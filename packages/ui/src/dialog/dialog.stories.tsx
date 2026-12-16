import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "../button/button.tsx";
import { ConfirmDialog, Dialog, DialogBody, DialogClose, DialogContent, DialogFooter, DialogTrigger } from "./dialog.tsx";

const meta = { title: "Components/Dialog" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const long = Array.from({ length: 24 }, (_, i) => <p key={i} className="py-1">Paragraph {i + 1}: long content scrolls inside the body while the header and footer stay put.</p>);

function Example({ size = "md", children, defaultOpen = false }: { size?: "sm" | "md" | "lg"; children?: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <Dialog defaultOpen={defaultOpen}>
      <DialogTrigger asChild><Button>Rename project</Button></DialogTrigger>
      <DialogContent title="Rename project" description="Everyone in the workspace will see the new name." size={size}>
        <DialogBody>{children ?? <input aria-label="Name" defaultValue="Apollo" className="h-control-md w-full rounded-control border border-input-border bg-input-bg px-3 text-body" />}</DialogBody>
        <DialogFooter>
          <DialogClose asChild><Button>Cancel</Button></DialogClose>
          <Button variant="primary">Save name</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export const Default: Story = { render: () => <Example /> };
export const OpenByDefault: Story = { render: () => <Example defaultOpen /> };
export const Small: Story = { render: () => <Example size="sm" defaultOpen /> };
export const Large: Story = { render: () => <Example size="lg" defaultOpen /> };
export const ScrollingBody: Story = { render: () => <Example defaultOpen>{long}</Example> };

export const Confirm: Story = {
  render: () => (
    <ConfirmDialog
      defaultOpen
      trigger={<Button variant="danger">Delete project</Button>}
      title="Delete Apollo?"
      description="This removes the project and its 14 files. You cannot undo this."
      confirmLabel="Delete project"
      onConfirm={() => {}}
    />
  ),
};
export const ConfirmPending: Story = {
  render: () => (
    <ConfirmDialog
      defaultOpen pending
      title="Delete Apollo?"
      description="This removes the project and its 14 files. You cannot undo this."
      confirmLabel="Delete project"
      onConfirm={() => {}}
    />
  ),
};
export const ConfirmControlled: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false);
    const [pending, setPending] = useState(false);
    return (
      <>
        <Button variant="danger" onClick={() => setOpen(true)}>Remove member</Button>
        <ConfirmDialog
          open={open} onOpenChange={setOpen} pending={pending} title="Remove Dana?" description="Dana loses access immediately."
          confirmLabel="Remove member"
          onConfirm={() => { setPending(true); setTimeout(() => { setPending(false); setOpen(false); }, 1200); }}
        />
      </>
    );
  },
};
