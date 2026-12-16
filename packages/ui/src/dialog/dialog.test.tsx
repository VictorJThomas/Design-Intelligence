import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useRef, useState } from "react";
import { expectAccessible } from "../../test/axe.ts";
import { Button } from "../button/button.tsx";
import { ConfirmDialog, Dialog, DialogBody, DialogContent, DialogFooter, DialogTrigger } from "./dialog.tsx";

function Example() {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <Dialog>
      <DialogTrigger asChild><Button>Rename</Button></DialogTrigger>
      <DialogContent title="Rename project" description="Pick a clear name." initialFocus={ref}>
        <DialogBody><input ref={ref} aria-label="Name" /><button type="button">Other</button></DialogBody>
        <DialogFooter><Button>Cancel</Button><Button variant="primary">Save</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Controlled() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open from state</Button>
      <Dialog open={open} onOpenChange={setOpen}><DialogContent title="Details"><DialogBody>Text</DialogBody></DialogContent></Dialog>
    </>
  );
}

describe("Dialog", () => {
  it("returns focus when it was opened by state, without a trigger", async () => {
    render(<Controlled />);
    const opener = screen.getByRole("button", { name: "Open from state" });
    await userEvent.click(opener);
    await screen.findByRole("dialog", { name: "Details" });
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(opener).toHaveFocus());
  });

  it("opens with a name and description, focuses the chosen element, traps Tab, and returns focus", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Rename" });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "Rename project" });
    expect(dialog).toHaveAccessibleDescription("Pick a clear name.");
    expect(screen.getByLabelText("Name")).toHaveFocus();
    for (let i = 0; i < 8; i++) {
      await userEvent.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("closes from the close button", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Rename" }));
    await userEvent.click(await screen.findByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("portals into the given container", async () => {
    const host = document.createElement("div");
    document.body.append(host);
    render(<Dialog defaultOpen><DialogContent title="T" container={host}><DialogBody>x</DialogBody></DialogContent></Dialog>);
    expect(host).toContainElement(await screen.findByRole("dialog"));
  });

  it("has no structural accessibility violations while open", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Rename" }));
    await screen.findByRole("dialog");
    await expectAccessible();
  });
});

describe("ConfirmDialog", () => {
  function Confirm({ pending = false, onConfirm = vi.fn() }: { pending?: boolean; onConfirm?: () => void }) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Delete</Button>
        <ConfirmDialog
          open={open} onOpenChange={setOpen} title="Delete project?" description="This cannot be undone."
          confirmLabel="Delete project" pending={pending} onConfirm={onConfirm}
        />
      </>
    );
  }

  it("starts on Cancel, names the action, and calls onConfirm", async () => {
    const onConfirm = vi.fn();
    render(<Confirm onConfirm={onConfirm} />);
    await userEvent.click(screen.getByRole("button", { name: "Delete" }));
    const dialog = await screen.findByRole("alertdialog", { name: "Delete project?" });
    expect(dialog).toHaveAccessibleDescription("This cannot be undone.");
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus();
    await userEvent.click(screen.getByRole("button", { name: "Delete project" }));
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it("cancels with Escape and returns focus", async () => {
    render(<Confirm />);
    const trigger = screen.getByRole("button", { name: "Delete" });
    await userEvent.click(trigger);
    await screen.findByRole("alertdialog");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("cannot be dismissed or confirmed again while pending", async () => {
    const onConfirm = vi.fn();
    render(<Confirm pending onConfirm={onConfirm} />);
    await userEvent.click(screen.getByRole("button", { name: "Delete" }));
    await screen.findByRole("alertdialog");
    const confirm = screen.getByRole("button", { name: "Delete project" });
    expect(confirm).toHaveAttribute("aria-busy", "true");
    await userEvent.click(confirm);
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await userEvent.keyboard("{Escape}");
    expect(onConfirm).not.toHaveBeenCalled();
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  });

  it("has no structural accessibility violations while open", async () => {
    render(<ConfirmDialog defaultOpen title="Delete?" description="Gone for good." confirmLabel="Delete" onConfirm={() => {}} />);
    await screen.findByRole("alertdialog");
    await expectAccessible();
  });
});
