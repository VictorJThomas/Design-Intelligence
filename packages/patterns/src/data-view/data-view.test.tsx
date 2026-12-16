import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expectAccessible } from "../../../ui/test/axe.ts";
import { Button } from "@di/ui";
import type { FilterDef } from "../filter-bar/filter-bar.tsx";
import { DataView, initialDataViewState, type DataColumn, type DataViewProps, type DataViewState } from "./data-view.tsx";

interface Invoice { id: string; customer: string; amount: number; status: string }
const all: Invoice[] = Array.from({ length: 12 }, (_, i) => ({ id: `INV-${100 + i}`, customer: `Customer ${String.fromCharCode(65 + i)}`, amount: 100 + i * 25, status: i % 3 === 0 ? "overdue" : "paid" }));
const columns: DataColumn<Invoice>[] = [
  { id: "id", header: "Invoice", cell: (r) => r.id, sortable: true },
  { id: "customer", header: "Customer", cell: (r) => r.customer },
  { id: "amount", header: "Amount", cell: (r) => `$${r.amount}`, numeric: true, sortable: true },
];
const filters: FilterDef[] = [{ id: "status", label: "Status", multiple: true, options: [{ value: "paid", label: "Paid" }, { value: "overdue", label: "Overdue" }] }];

function Harness(extra: Partial<DataViewProps<Invoice>> & { source?: Invoice[]; onState?: (s: DataViewState) => void }) {
  const { source = all, onState, ...rest } = extra;
  const [state, setState] = useState(initialDataViewState);
  const wanted = state.filter.filters.status ?? [];
  const matching = source.filter((r) => (wanted.length === 0 || wanted.includes(r.status)) && r.customer.toLowerCase().includes(state.filter.query.toLowerCase()));
  const rows = matching.slice(state.page * 5, state.page * 5 + 5);
  return (
    <DataView
      label="Invoices" columns={columns} rows={rows} total={matching.length} pageSize={5} filters={filters}
      getRowId={(r) => r.id} getRowLabel={(r) => r.id} state={state}
      onStateChange={(s) => { setState(s); onState?.(s); }}
      bulkActions={<Button size="sm">Send reminder</Button>}
      firstUse={{ title: "No invoices yet", description: "Invoices you create appear here.", action: <Button variant="primary">New invoice</Button> }}
      {...rest}
    />
  );
}

describe("DataView", () => {
  it("pages without infinite scroll and explains the limits", async () => {
    render(<Harness />);
    expect(screen.getByText("Showing 1–5 of 12")).toBeInTheDocument();
    const previous = screen.getByRole("button", { name: "Previous" });
    expect(previous).toHaveAccessibleDescription("You are on the first page");
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Showing 6–10 of 12")).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "INV-105" })).toBeInTheDocument();
  });

  it("cycles the sort on a header and reports it in state", async () => {
    const onState = vi.fn();
    render(<Harness onState={onState} />);
    const header = screen.getByRole("columnheader", { name: "Amount" });
    await userEvent.click(within(header).getByRole("button"));
    expect(onState).toHaveBeenLastCalledWith(expect.objectContaining({ sort: { column: "amount", direction: "ascending" }, page: 0 }));
    await userEvent.click(within(header).getByRole("button"));
    expect(onState).toHaveBeenLastCalledWith(expect.objectContaining({ sort: { column: "amount", direction: "descending" } }));
    await userEvent.click(within(header).getByRole("button"));
    expect(onState).toHaveBeenLastCalledWith(expect.objectContaining({ sort: null }));
  });

  it("selects rows, shows the bulk bar and clears it", async () => {
    render(<Harness />);
    expect(screen.queryByRole("region", { name: "Bulk actions" })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("checkbox", { name: "Select INV-101" }));
    const bar = screen.getByRole("region", { name: "Bulk actions" });
    expect(within(bar).getByText("1 selected")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "Select all results on this page" })).toBePartiallyChecked();
    await userEvent.click(screen.getByRole("checkbox", { name: "Select all results on this page" }));
    expect(within(bar).getByText("5 selected")).toBeInTheDocument();
    await userEvent.click(within(bar).getByRole("button", { name: "Clear selection" }));
    expect(screen.queryByRole("region", { name: "Bulk actions" })).not.toBeInTheDocument();
  });

  it("distinguishes first use from no results, and clears filters from the latter", async () => {
    const { unmount } = render(<Harness source={[]} />);
    expect(screen.getByRole("heading", { name: "No invoices yet" })).toBeInTheDocument();
    unmount();
    render(<Harness />);
    await userEvent.type(screen.getByRole("searchbox"), "zzz");
    expect(screen.getByRole("heading", { name: "No results match" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(screen.getByRole("table")).toBeInTheDocument();
  });

  it("shows skeleton rows with one loading message", () => {
    render(<Harness status="loading" />);
    expect(screen.getByRole("status")).toHaveTextContent("Loading Invoices");
    expect(screen.getByRole("table")).toHaveAttribute("aria-busy", "true");
  });

  it("offers retry on error", async () => {
    const onRetry = vi.fn();
    render(<Harness status="error" onRetry={onRetry} />);
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalled();
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<Harness />);
    await expectAccessible(container);
  });
});
