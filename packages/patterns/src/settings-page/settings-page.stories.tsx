import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input, Select, SelectOption } from "@di/ui";
import { useState } from "react";
import { DangerZone, SettingsPage, SettingsRow, SettingsSaveBar, SettingsSection, SettingsSwitchRow } from "./settings-page.tsx";

const meta = { title: "Patterns/Settings page", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Example({ startDirty = false, error, saving = false, pendingSwitch = false }: { startDirty?: boolean; error?: string; saving?: boolean; pendingSwitch?: boolean }) {
  const [name, setName] = useState(startDirty ? "Harbor Lane studio" : "Harbor Lane");
  const [digest, setDigest] = useState(true);
  const dirty = name !== "Harbor Lane";
  return (
    <SettingsPage title="Workspace settings" sections={[{ id: "general", label: "General" }, { id: "notifications", label: "Notifications" }, { id: "danger-zone", label: "Danger zone" }]}>
      <SettingsSection id="general" title="General" description="How your workspace appears to members.">
        <SettingsRow label="Workspace name" description="Shown in the sidebar and in invitations.">
          <Input value={name} onChange={(event) => setName(event.target.value)} />
        </SettingsRow>
        <SettingsRow label="Default timezone">
          <Select defaultValue="utc" aria-label="Default timezone">
            <SelectOption value="utc" label="UTC" />
            <SelectOption value="cet" label="Central European Time" />
          </Select>
        </SettingsRow>
      </SettingsSection>
      <SettingsSection id="notifications" title="Notifications" description="Switches apply as soon as you change them.">
        <SettingsSwitchRow label="Weekly digest" description="A summary every Monday morning." checked={digest} onCheckedChange={setDigest} pending={pendingSwitch} />
        <SettingsSwitchRow label="Billing alerts" description="Only owners can change this." checked unavailableReason="Ask an owner to change billing alerts" onCheckedChange={() => {}} />
      </SettingsSection>
      <DangerZone title="Delete this workspace" description="Removes all projects and members. This cannot be undone." actionLabel="Delete workspace" confirmText="Harbor Lane" onConfirm={() => {}} />
      <SettingsSaveBar dirty={dirty} saving={saving} error={error} onSave={() => {}} onDiscard={() => setName("Harbor Lane")} />
    </SettingsPage>
  );
}

export const Clean: Story = { render: () => <Example /> };
export const UnsavedChanges: Story = { render: () => <Example startDirty /> };
export const Saving: Story = { render: () => <Example startDirty saving /> };
export const SaveFailed: Story = { render: () => <Example startDirty error="We could not save. Check your connection and try again." /> };
export const SwitchPending: Story = { render: () => <Example pendingSwitch /> };
