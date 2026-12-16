import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Button } from "@di/ui";
import { useState } from "react";
import type { FilterDef } from "../filter-bar/filter-bar.tsx";
import { DataView, initialDataViewState, type DataColumn, type DataViewProps, type DataViewState } from "./data-view.tsx";

interface Invoice { id: string; customer: string; issued: string; amount: number; status: "paid" | "overdue" | "draft" }
const names = ["Harbor Bakery", "Northfield Clinic", "Lumen Studio", "Orchard Logistics", "Pine & Pixel", "Tidewater Books", "Alder Cycles", "Kestrel Labs", "Meadow Dental", "Summit Print", "Quill & Co", "Fernway Tea"];
const data: Invoice[] = names.flatMap((customer, i) => [0, 1, 2].map((k): Invoice => ({
  id: `INV-${2000 + i * 3 + k}`, customer, issued: `2026-${String(10 - k).padStart(2, "0")}-${String(3 + i).padStart(2, "0")}`,
  amount: 180 + ((i * 7 + k * 13) % 11) * 95.5, status: (["paid", "overdue", "draft"] as const)[(i + k) % 3]!,
})));
const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });
const statusLabel = { paid: "Paid", overdue: "Overdue", draft: "Draft" } as const;
const money = new Intl.NumberFormat("en", { style: "currency", currency: "USD" });

const columns: DataColumn<Invoice>[] = [
  { id: "id", header: "Invoice", cell: (r) => <span className="font-medium">{r.id}</span>, sortable: true },
  { id: "customer", header: "Customer", cell: (r) => r.customer, sortable: true },
  { id: "issued", header: "Issued", cell: (r) => day.format(new Date(`${r.issued}T00:00:00`)), sortable: true },
  { id: "status", header: "Status", cell: (r) => <Badge tone={r.status === "paid" ? "success" : r.status === "overdue" ? "danger" : "neutral"} dot>{statusLabel[r.status]}</Badge> },
  { id: "amount", header: "Amount", cell: (r) => money.format(r.amount), numeric: true, sortable: true },
];
const filters: FilterDef[] = [{ id: "status", label: "Status", multiple: true, options: [{ value: "paid", label: "Paid" }, { value: "overdue", label: "Overdue" }, { value: "draft", label: "Draft" }] }];

function Demo({ source = data, ...rest }: Partial<DataViewProps<Invoice>> & { source?: Invoice[] }) {
  const [state, setState] = useState<DataViewState>(initialDataViewState);
  const wanted = state.filter.filters.status ?? [];
  let matching = source.filter((r) => (wanted.length === 0 || wanted.includes(r.status)) && `${r.customer} ${r.id}`.toLowerCase().includes(state.filter.query.toLowerCase()));
  if (state.sort) {
    const key = state.sort.column as keyof Invoice;
    const sign = state.sort.direction === "ascending" ? 1 : -1;
    matching = [...matching].sort((a, b) => (a[key] > b[key] ? sign : a[key] < b[key] ? -sign : 0));
  }
  return (
    <DataView
      label="Invoices" columns={columns} filters={filters} state={state} onStateChange={setState} pageSize={8}
      rows={matching.slice(state.page * 8, state.page * 8 + 8)} total={matching.length}
      getRowId={(r) => r.id} getRowLabel={(r) => r.id}
      bulkActions={<><Button size="sm">Send reminder</Button><Button size="sm">Export</Button></>}
      firstUse={{ title: "No invoices yet", description: "Create your first invoice to start getting paid.", action: <Button variant="primary">New invoice</Button> }}
      {...rest}
    />
  );
}

const meta = {
  title: "Patterns/Data view",
  component: Demo,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Loading: Story = { args: { status: "loading" } };
export const FirstUse: Story = { args: { source: [] } };
export const LoadFailed: Story = { args: { status: "error", onRetry: () => {} } };
export const SmallScreen: Story = { parameters: { viewport: { defaultViewport: "mobile1" } } };
