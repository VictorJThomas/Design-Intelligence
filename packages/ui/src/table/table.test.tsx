import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../test/axe.ts";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "./table.tsx";

function Example({ sort = "none", onSort = vi.fn() }: { sort?: "ascending" | "descending" | "none"; onSort?: () => void }) {
  return (
    <Table label="Invoices">
      <TableCaption>Invoices this quarter</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead sort={sort} onSort={onSort}>Customer</TableHead>
          <TableHead numeric>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow selected><TableCell>Acme</TableCell><TableCell numeric>1,200.00</TableCell></TableRow>
        <TableRow><TableCell>Globex</TableCell><TableCell numeric>980.50</TableCell></TableRow>
      </TableBody>
    </Table>
  );
}

describe("Table", () => {
  it("is a real table inside a labelled, keyboard-focusable scroll region", async () => {
    render(<Example />);
    const region = screen.getByRole("region", { name: "Invoices" });
    expect(within(region).getByRole("table", { name: "Invoices this quarter" })).toBeInTheDocument();
    await userEvent.tab();
    expect(region).toHaveFocus();
  });

  it("exposes column headers and cells", () => {
    render(<Example />);
    expect(screen.getByRole("columnheader", { name: "Amount" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "980.50" })).toBeInTheDocument();
  });

  it("sets aria-sort and sorts from a button inside the header", async () => {
    const onSort = vi.fn();
    const { rerender } = render(<Example onSort={onSort} />);
    expect(screen.getByRole("columnheader", { name: "Customer" })).toHaveAttribute("aria-sort", "none");
    await userEvent.click(screen.getByRole("button", { name: "Customer" }));
    expect(onSort).toHaveBeenCalledOnce();
    rerender(<Example sort="ascending" onSort={onSort} />);
    expect(screen.getByRole("columnheader", { name: "Customer" })).toHaveAttribute("aria-sort", "ascending");
    expect(screen.getByRole("columnheader", { name: "Amount" })).not.toHaveAttribute("aria-sort");
  });

  it("marks the selected row", () => {
    render(<Example />);
    expect(screen.getByRole("row", { name: /Acme/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("row", { name: /Globex/ })).not.toHaveAttribute("aria-selected");
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<Example sort="descending" />);
    await expectAccessible(container);
  });
});
