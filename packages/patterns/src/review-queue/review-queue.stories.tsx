import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ReviewQueue, type ReviewDecision, type ReviewItem } from "./review-queue.tsx";

const meta = { title: "Patterns/Review queue", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const items: ReviewItem[] = [
  { id: "1", title: "Fix typo in refund policy", author: { name: "Noor Haddad", kind: "person" }, why: "The policy says 'refnud' in the second paragraph.", source: { label: "Help centre, refund policy", href: "#policy" }, risk: "low", before: "Refunds are issued within 5 days of a refnud request.", after: "Refunds are issued within 5 days of a refund request." },
  { id: "2", title: "Merge duplicate customer Ada Lindqvist", author: { name: "Tidy-up agent", kind: "agent" }, why: "Two records share the same email and billing address. The newer one has no orders.", source: { label: "Customers, 2 matching records", href: "#customers" }, risk: "medium", before: "2 records, 14 orders on the older one", after: "1 record, 14 orders" },
  { id: "3", title: "Lower the free shipping threshold", author: { name: "Pricing agent", kind: "agent" }, why: "Basket value is flat for orders between 45 and 50, suggesting people stop just under the limit.", source: { label: "Orders, last 90 days", href: "#orders" }, risk: "high", before: "Free shipping over 50.00", after: "Free shipping over 45.00" },
  { id: "4", title: "Rename tag 'sale' to 'on-sale'", author: { name: "Kofi Mensah", kind: "person" }, why: "Matches the naming of the other status tags.", source: { label: "Tags", href: "#tags" }, risk: "low", before: "sale", after: "on-sale" },
];
const decisions: ReviewDecision[] = [
  { id: "d1", title: "Update footer copyright year", outcome: "approved", by: "Dana Reyes", at: "2026-03-12T10:20:00" },
  { id: "d2", title: "Delete all draft products", outcome: "rejected", by: "Dana Reyes", at: "2026-03-11T16:05:00", reason: "Three of these are still being edited." },
];

function Example({ initial = items, trail = decisions }: { initial?: ReviewItem[]; trail?: ReviewDecision[] }) {
  const [list, setList] = useState(initial);
  const [log, setLog] = useState(trail);
  const record = (item: ReviewItem, outcome: "approved" | "rejected", reason?: string) =>
    setLog((l) => [{ id: `${item.id}-${l.length}`, title: item.title, outcome, by: "You", at: new Date().toISOString(), ...(reason ? { reason } : {}) }, ...l]);
  return (
    <ReviewQueue
      items={list} decisions={log}
      onApprove={(id) => { const item = list.find((i) => i.id === id)!; record(item, "approved"); setList(list.filter((i) => i.id !== id)); }}
      onReject={(id, reason) => { const item = list.find((i) => i.id === id)!; record(item, "rejected", reason); setList(list.filter((i) => i.id !== id)); }}
      onApproveLowRisk={(ids) => { list.filter((i) => ids.includes(i.id)).forEach((i) => record(i, "approved")); setList(list.filter((i) => !ids.includes(i.id))); }}
    />
  );
}

export const Default: Story = { render: () => <Example /> };
export const OnlyHigherRisk: Story = { render: () => <Example initial={items.filter((i) => i.risk !== "low")} /> };
export const Empty: Story = { render: () => <Example initial={[]} /> };
export const EmptyWithoutHistory: Story = { render: () => <Example initial={[]} trail={[]} /> };
