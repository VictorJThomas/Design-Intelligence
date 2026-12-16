import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expectAccessible } from "../../../ui/test/axe.ts";
import { emptyFilterValue, FilterBar, type FilterDef, type FilterValue } from "./filter-bar.tsx";

const filters: FilterDef[] = [
  { id: "status", label: "Status", multiple: true, options: [{ value: "open", label: "Open" }, { value: "closed", label: "Closed" }] },
  { id: "owner", label: "Owner", options: [{ value: "me", label: "Me" }, { value: "team", label: "My team" }] },
];

function Harness({ initial = emptyFilterValue, count = 24 }: { initial?: FilterValue; count?: number }) {
  const [value, setValue] = useState(initial);
  return <FilterBar filters={filters} value={value} onChange={setValue} resultCount={count} />;
}

describe("FilterBar", () => {
  it("shows applied filters as removable chips and announces the count", async () => {
    render(<Harness initial={{ query: "", filters: { status: ["open", "closed"] } }} />);
    const chips = screen.getByRole("list", { name: "Applied filters" });
    expect(within(chips).getAllByRole("listitem")).toHaveLength(2);
    await userEvent.click(screen.getByRole("button", { name: "Remove filter Status: Open" }));
    expect(within(chips).getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("24 results")).toHaveAttribute("aria-live", "polite");
  });

  it("applies a multi-select filter from its popover by keyboard", async () => {
    render(<Harness />);
    await userEvent.click(screen.getByRole("button", { name: "Status" }));
    const dialog = await screen.findByRole("dialog", { name: "Status" });
    await userEvent.click(within(dialog).getByRole("checkbox", { name: "Open" }));
    await userEvent.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: /Status \(1\)/ })).toBeInTheDocument();
    expect(screen.getByText("Status: Open")).toBeInTheDocument();
  });

  it("allows one value for a single-select filter", async () => {
    render(<Harness />);
    await userEvent.click(screen.getByRole("button", { name: "Owner" }));
    const dialog = await screen.findByRole("dialog", { name: "Owner" });
    await userEvent.click(within(dialog).getByRole("radio", { name: "My team" }));
    expect(screen.getByText("Owner: My team")).toBeInTheDocument();
  });

  it("searches, and clear all resets query and filters and returns focus to the search", async () => {
    render(<Harness initial={{ query: "", filters: { owner: ["me"] } }} />);
    const search = screen.getByRole("searchbox", { name: "Search" });
    await userEvent.type(search, "invoice");
    expect(search).toHaveValue("invoice");
    await userEvent.click(screen.getByRole("button", { name: "Clear all" }));
    expect(search).toHaveValue("");
    expect(search).toHaveFocus();
    expect(screen.queryByRole("list", { name: "Applied filters" })).not.toBeInTheDocument();
  });

  it("uses the singular for one result", () => {
    render(<Harness count={1} />);
    expect(screen.getByText("1 result")).toBeInTheDocument();
  });

  it("offers every filter in one drawer for small screens", async () => {
    render(<Harness />);
    await userEvent.click(screen.getByRole("button", { name: "Filters" }));
    const dialog = await screen.findByRole("dialog", { name: "Filters" });
    expect(within(dialog).getByRole("checkbox", { name: "Closed" })).toBeInTheDocument();
    expect(within(dialog).getByRole("radiogroup", { name: "Owner" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Show 24 results" })).toBeInTheDocument();
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<Harness initial={{ query: "a", filters: { status: ["open"] } }} />);
    await expectAccessible(container);
  });
});
