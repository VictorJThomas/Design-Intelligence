import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Input } from "@di/ui";
import { useState } from "react";
import { expectAccessible } from "../../../ui/test/axe.ts";
import { DangerZone, SettingsPage, SettingsRow, SettingsSaveBar, SettingsSection, SettingsSwitchRow } from "./settings-page.tsx";

function Example({ onSave = vi.fn(), onDelete = vi.fn(), onToggle = vi.fn() }: { onSave?: () => void; onDelete?: () => void; onToggle?: (v: boolean) => void }) {
  const [name, setName] = useState("Harbor Lane");
  const [on, setOn] = useState(false);
  return (
    <SettingsPage title="Settings" sections={[{ id: "general", label: "General" }, { id: "alerts", label: "Alerts" }]}>
      <SettingsSection id="general" title="General">
        <SettingsRow label="Workspace name"><Input value={name} onChange={(e) => setName(e.target.value)} /></SettingsRow>
      </SettingsSection>
      <SettingsSection id="alerts" title="Alerts">
        <SettingsSwitchRow label="Weekly digest" checked={on} onCheckedChange={(v) => { setOn(v); onToggle(v); }} />
      </SettingsSection>
      <DangerZone title="Delete workspace" description="Removes everything." actionLabel="Delete workspace" confirmText="Harbor Lane" onConfirm={onDelete} />
      <SettingsSaveBar dirty={name !== "Harbor Lane"} onSave={onSave} onDiscard={() => setName("Harbor Lane")} />
    </SettingsPage>
  );
}

describe("SettingsPage", () => {
  it("has section navigation linking to each section", async () => {
    render(<Example />);
    const link = screen.getByRole("link", { name: "Alerts" });
    expect(link).toHaveAttribute("href", "#alerts");
    await userEvent.click(link);
    expect(link).toHaveAttribute("aria-current", "location");
    expect(screen.getByRole("region", { name: "Alerts" })).toBeInTheDocument();
  });

  it("holds text edits behind an unsaved bar, which saves or discards", async () => {
    const onSave = vi.fn();
    render(<Example onSave={onSave} />);
    expect(screen.queryByRole("button", { name: "Save changes" })).not.toBeInTheDocument();
    await userEvent.type(screen.getByLabelText("Workspace name"), "!");
    expect(screen.getByRole("status")).toHaveTextContent("You have unsaved changes");
    await userEvent.click(screen.getByRole("button", { name: "Save changes" }));
    expect(onSave).toHaveBeenCalledOnce();
    await userEvent.click(screen.getByRole("button", { name: "Discard" }));
    expect(screen.getByLabelText("Workspace name")).toHaveValue("Harbor Lane");
    expect(screen.queryByRole("button", { name: "Save changes" })).not.toBeInTheDocument();
  });

  it("applies switches at once without a save bar", async () => {
    const onToggle = vi.fn();
    render(<Example onToggle={onToggle} />);
    await userEvent.click(screen.getByRole("switch", { name: "Weekly digest" }));
    expect(onToggle).toHaveBeenCalledWith(true);
    expect(screen.queryByRole("button", { name: "Save changes" })).not.toBeInTheDocument();
  });

  it("only enables deletion once the name is typed exactly", async () => {
    const onDelete = vi.fn();
    render(<Example onDelete={onDelete} />);
    await userEvent.click(screen.getByRole("button", { name: "Delete workspace" }));
    const dialog = await screen.findByRole("dialog", { name: "Delete workspace" });
    const confirm = dialog.querySelectorAll("button")[1] as HTMLButtonElement;
    const confirmByName = screen.getAllByRole("button", { name: "Delete workspace" }).find((b) => dialog.contains(b))!;
    expect(confirmByName).toBe(confirm);
    await userEvent.click(confirmByName);
    expect(onDelete).not.toHaveBeenCalled();
    expect(confirmByName).toHaveAccessibleDescription("Type Harbor Lane to enable this");
    await userEvent.type(screen.getByLabelText("Type Harbor Lane to confirm"), "Harbor Lane");
    await userEvent.click(confirmByName);
    expect(onDelete).toHaveBeenCalledOnce();
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<Example />);
    await expectAccessible(container);
  });
});
