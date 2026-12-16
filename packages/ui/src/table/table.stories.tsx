import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "./table.tsx";

const meta = { title: "Components/Table" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const rows = [
  { id: 1, customer: "Acme", status: "Paid", amount: 1200 },
  { id: 2, customer: "Globex", status: "Overdue", amount: 980.5 },
  { id: 3, customer: "Initech", status: "Draft", amount: 45 },
  { id: 4, customer: "Umbrella", status: "Paid", amount: 15300.25 },
];

function Example({ density = "comfortable", selectedId, many = false }: { density?: "compact" | "comfortable"; selectedId?: number; many?: boolean }) {
  const [dir, setDir] = useState<"ascending" | "descending">("ascending");
  const data = many ? Array.from({ length: 5 }, () => rows).flat().map((r, i) => ({ ...r, id: i })) : rows;
  const sorted = [...data].sort((a, b) => (dir === "ascending" ? a.amount - b.amount : b.amount - a.amount));
  return (
    <Table label="Invoices" density={density} regionClassName={many ? "max-h-64" : undefined}>
      <TableCaption>Invoices this quarter</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Customer</TableHead>
          <TableHead>Status</TableHead>
          <TableHead numeric sort={dir} onSort={() => setDir(dir === "ascending" ? "descending" : "ascending")}>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sorted.map((r) => (
          <TableRow key={r.id} selected={r.id === selectedId}>
            <TableCell>{r.customer}</TableCell>
            <TableCell>{r.status}</TableCell>
            <TableCell numeric>{r.amount.toLocaleString("en", { minimumFractionDigits: 2 })}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export const Comfortable: Story = { render: () => <Example /> };
export const Compact: Story = { render: () => <Example density="compact" /> };
export const SelectedRow: Story = { render: () => <Example selectedId={2} /> };
export const StickyHeaderScrolling: Story = { render: () => <Example many density="compact" /> };
export const NarrowScrollRegion: Story = { render: () => <div className="w-72"><Example /></div> };
