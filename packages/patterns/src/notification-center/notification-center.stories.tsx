import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { NotificationCenter, type NotificationItem } from "./notification-center.tsx";

const meta = { title: "Patterns/Notification center", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const now = new Date("2026-03-12T15:00:00");
const items: NotificationItem[] = [
  { id: "1", title: "Dana Reyes requested your review", body: "Pricing page copy, 3 changes", time: "2026-03-12T14:20:00", read: false, action: { label: "Open review", onSelect: () => {} } },
  { id: "2", title: "Export finished", body: "orders-march.csv is ready to download", time: "2026-03-12T09:05:00", read: false },
  { id: "3", title: "Invoice 1042 was paid", time: "2026-03-11T17:45:00", read: true },
  { id: "4", title: "Kofi Mensah joined Harbor Lane", time: "2026-03-09T11:00:00", read: true },
];

function Example({ initial = items, status, defaultOpen = true }: { initial?: NotificationItem[]; status?: "ready" | "loading" | "error"; defaultOpen?: boolean }) {
  const [list, setList] = useState(initial);
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="flex justify-end p-4">
      <NotificationCenter
        items={list} status={status} now={now} open={open} onOpenChange={setOpen}
        onMarkRead={(id) => setList(list.map((n) => (n.id === id ? { ...n, read: true } : n)))}
        onMarkAllRead={() => setList(list.map((n) => ({ ...n, read: true })))}
        onRetry={() => {}}
      />
    </div>
  );
}

export const WithUnread: Story = { render: () => <Example /> };
export const Closed: Story = { render: () => <Example defaultOpen={false} /> };
export const AllRead: Story = { render: () => <Example initial={items.map((n) => ({ ...n, read: true }))} /> };
export const Empty: Story = { render: () => <Example initial={[]} /> };
export const Loading: Story = { render: () => <Example status="loading" /> };
export const LoadFailed: Story = { render: () => <Example status="error" /> };
