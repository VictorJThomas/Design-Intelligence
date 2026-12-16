import type { Meta, StoryObj } from "@storybook/react-vite";
import { FilePlus, Settings, UserPlus } from "lucide-react";
import { Button } from "../button/button.tsx";
import { CommandPalette, useCommandPalette, type SemanticAction } from "./command-palette.tsx";

const meta = { title: "Components/CommandPalette" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const actions: SemanticAction[] = [
  { id: "new", label: "New document", group: "Create", shortcut: "Ctrl+N", keywords: ["add"], icon: <FilePlus />, run: () => {} },
  { id: "invite", label: "Invite teammate", group: "Team", icon: <UserPlus />, run: () => {} },
  { id: "billing", label: "Open billing", group: "Team", icon: <Settings />, run: () => {}, unavailableReason: "Only owners can see billing" },
];

function Example({ list = actions, loading = false, startOpen = false }: { list?: SemanticAction[]; loading?: boolean; startOpen?: boolean }) {
  const palette = useCommandPalette(startOpen);
  return (
    <>
      <Button onClick={() => palette.onOpenChange(true)}>Open (Ctrl+K)</Button>
      <CommandPalette {...palette} actions={list} loading={loading} />
    </>
  );
}

export const Default: Story = { render: () => <Example /> };
export const OpenByDefault: Story = { render: () => <Example startOpen /> };
export const Loading: Story = { render: () => <Example startOpen loading list={[]} /> };
export const Empty: Story = { render: () => <Example startOpen list={[]} /> };
