import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expectAccessible } from "../../../ui/test/axe.ts";
import { DetailPanel, EditableField, type EditableFieldProps } from "./detail-panel.tsx";

function Editable({ onSave, ...rest }: Partial<EditableFieldProps>) {
  const [value, setValue] = useState("Harbor Bakery");
  return <div><EditableField label="Customer" value={value} onSave={async (v) => { await onSave?.(v); setValue(v); }} {...rest} /></div>;
}

describe("EditableField", () => {
  it("edits, saves with Enter and returns focus to the edit button", async () => {
    const onSave = vi.fn();
    render(<Editable onSave={onSave} />);
    await userEvent.click(screen.getByRole("button", { name: "Edit Customer" }));
    const input = screen.getByRole("textbox", { name: "Customer" });
    expect(input).toHaveFocus();
    await userEvent.clear(input);
    await userEvent.type(input, "Harbor Bakery Ltd{Enter}");
    expect(onSave).toHaveBeenCalledWith("Harbor Bakery Ltd");
    expect(await screen.findByText("Harbor Bakery Ltd")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Edit Customer" })).toHaveFocus();
  });

  it("cancels with Escape and keeps the old value", async () => {
    const onSave = vi.fn();
    render(<Editable onSave={onSave} />);
    await userEvent.click(screen.getByRole("button", { name: "Edit Customer" }));
    await userEvent.type(screen.getByRole("textbox"), " extra{Escape}");
    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByText("Harbor Bakery")).toBeInTheDocument();
  });

  it("undoes a saved change", async () => {
    const onSave = vi.fn();
    render(<Editable onSave={onSave} />);
    await userEvent.click(screen.getByRole("button", { name: "Edit Customer" }));
    await userEvent.type(screen.getByRole("textbox"), "{Backspace}{Enter}");
    await userEvent.click(await screen.findByRole("button", { name: "Undo" }));
    expect(onSave).toHaveBeenLastCalledWith("Harbor Bakery");
    expect(await screen.findByText("Harbor Bakery")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Undo" })).not.toBeInTheDocument();
  });

  it("shows a validation error and does not save", async () => {
    const onSave = vi.fn();
    render(<Editable onSave={onSave} validate={(v) => (v.trim() ? undefined : "Enter a customer name")} />);
    await userEvent.click(screen.getByRole("button", { name: "Edit Customer" }));
    await userEvent.clear(screen.getByRole("textbox"));
    await userEvent.keyboard("{Enter}");
    expect(screen.getByText("Enter a customer name")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
    expect(onSave).not.toHaveBeenCalled();
  });

  it("keeps the editor open with an error when saving fails", async () => {
    render(<Editable onSave={() => Promise.reject(new Error("offline"))} />);
    await userEvent.click(screen.getByRole("button", { name: "Edit Customer" }));
    await userEvent.type(screen.getByRole("textbox"), "!{Enter}");
    expect(await screen.findByText(/Could not save/)).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });
});

describe("DetailPanel", () => {
  const history = [{ id: "h1", actor: "Priya Nair", verb: "changed the due date of", object: { label: "INV-2041" }, at: "2026-11-17T10:00:00" }];
  const panel = (extra = {}) => (
    <DetailPanel open onOpenChange={() => {}} title="INV-2041" description="Invoice details" sources={[{ label: "Signed order form", href: "#form" }]} history={history} now={new Date("2026-11-18T10:00:00")} {...extra}>
      <EditableField label="Customer" value="Harbor Bakery" onSave={() => {}} />
    </DetailPanel>
  );

  it("is a non-modal dialog, so the page behind stays available", () => {
    render(<><button>Behind</button>{panel()}</>);
    const dialog = screen.getByRole("dialog", { name: "INV-2041" });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Behind" })).toBeVisible();
    expect(within(dialog).getByRole("link", { name: "Signed order form" })).toHaveAttribute("href", "#form");
    expect(within(dialog).getByRole("heading", { name: "History" })).toBeInTheDocument();
  });

  it("moves between records and explains the ends", async () => {
    const onNext = vi.fn();
    render(panel({ navigation: { position: "1 of 24", onNext } }));
    expect(screen.getByRole("button", { name: "Previous record" })).toHaveAccessibleDescription("This is the first record");
    await userEvent.click(screen.getByRole("button", { name: "Next record" }));
    expect(onNext).toHaveBeenCalled();
    expect(screen.getByText("1 of 24")).toBeInTheDocument();
  });

  it("has no structural accessibility violations", async () => {
    render(panel({ navigation: { position: "1 of 24", onNext: () => {} } }));
    await expectAccessible(screen.getByRole("dialog"));
  });
});
