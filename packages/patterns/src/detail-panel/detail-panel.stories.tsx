import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@di/ui";
import { useState } from "react";
import { DetailPanel, EditableField, type DetailPanelProps } from "./detail-panel.tsx";

const history = [
  { id: "h1", actor: "Priya Nair", verb: "changed the due date of", object: { label: "INV-2041" }, detail: "from 12 Nov to 20 Nov", at: "2026-11-17T10:00:00" },
  { id: "h2", actor: "Tomas Berg", verb: "created", object: { label: "INV-2041" }, at: "2026-11-10T09:15:00" },
];

function Demo(props: Partial<DetailPanelProps>) {
  const [open, setOpen] = useState(true);
  const [customer, setCustomer] = useState("Harbor Bakery");
  const [note, setNote] = useState("Net 30, deliver to the side entrance");
  return (
    <div className="p-6">
      <p className="mb-3 max-w-md text-body text-secondary">The list stays usable while the panel is open. Press Escape to close it.</p>
      <Button onClick={() => setOpen(true)}>Open INV-2041</Button>
      <DetailPanel
        open={open} onOpenChange={setOpen} title="INV-2041" description="Invoice for Harbor Bakery"
        navigation={{ position: "3 of 24", onPrevious: () => {}, onNext: () => {} }}
        sources={[{ label: "Signed order form (PDF)", href: "#order-form" }, { label: "Delivery confirmation", href: "#delivery" }]}
        history={history} now={new Date("2026-11-18T12:00:00")} {...props}
      >
        <EditableField label="Customer" value={customer} onSave={setCustomer} validate={(v) => (v.trim() ? undefined : "Enter a customer name")} />
        <EditableField label="Note" value={note} onSave={setNote} />
      </DetailPanel>
    </div>
  );
}

const meta = {
  title: "Patterns/Detail panel",
  component: Demo,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const FirstRecord: Story = { args: { navigation: { position: "1 of 24", onNext: () => {} } } };
export const NoHistoryOrSources: Story = { args: { sources: [], history: [] } };
