import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../../ui/test/axe.ts";
import { DashboardOverview, type DashboardOverviewProps } from "./dashboard-overview.tsx";

const base: DashboardOverviewProps = {
  title: "Overview",
  ranges: [{ value: "7d", label: "Last 7 days" }, { value: "30d", label: "Last 30 days" }],
  range: "7d",
  onRangeChange: () => {},
  kpis: { status: "ready", data: [
    { id: "a", label: "Orders", value: "1,284" }, { id: "b", label: "Revenue", value: "$48,200" }, { id: "c", label: "Refund rate", value: "3.1%" },
  ] },
  trendTitle: "Orders per day",
  trend: { status: "ready", data: { labels: ["Mon", "Tue", "Wed"], series: [{ id: "s", label: "Orders", values: [10, 20, 15] }] } },
  activity: { status: "ready", data: [{ id: "1", actor: "Priya Nair", verb: "approved", object: { label: "Invoice template" }, at: "2026-11-18T10:00:00" }] },
  now: new Date("2026-11-18T12:00:00"),
};

describe("DashboardOverview", () => {
  it("renders all three panels under one date range control", () => {
    render(<DashboardOverview {...base} />);
    expect(screen.getAllByRole("combobox")).toHaveLength(1);
    expect(screen.getByRole("combobox", { name: "Date range" })).toHaveTextContent("Last 7 days");
    expect(screen.getByRole("region", { name: "Key figures" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Orders per day" })).toBeInTheDocument();
    expect(screen.getByText("Invoice template")).toBeInTheDocument();
  });

  it("reports a new range", async () => {
    const onRangeChange = vi.fn();
    render(<DashboardOverview {...base} onRangeChange={onRangeChange} />);
    await userEvent.click(screen.getByRole("combobox", { name: "Date range" }));
    await userEvent.click(await screen.findByRole("option", { name: "Last 30 days" }));
    expect(onRangeChange).toHaveBeenCalledWith("30d");
  });

  it("keeps working panels when one fails, and retries only that one", async () => {
    const onRetry = vi.fn();
    render(<DashboardOverview {...base} trend={{ status: "error", onRetry }} />);
    expect(screen.getByRole("heading", { name: "Orders per day did not load" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Key figures" })).toHaveTextContent("1,284");
    expect(screen.getByText("Invoice template")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Try again: Orders per day" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("shows loading in each panel", () => {
    render(<DashboardOverview {...base} kpis={{ status: "loading" }} trend={{ status: "loading" }} activity={{ status: "loading" }} />);
    expect(screen.getAllByRole("status").map((s) => s.textContent)).toEqual(expect.arrayContaining(["Loading key figures", "Loading Orders per day", "Loading activity"]));
  });

  it("replaces the panels with a first-use state", () => {
    render(<DashboardOverview {...base} firstUse={{ title: "Connect your store", description: "Numbers appear once orders arrive.", action: <button>Connect</button> }} />);
    expect(screen.getByRole("heading", { name: "Connect your store" })).toBeInTheDocument();
    expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<DashboardOverview {...base} activity={{ status: "error", onRetry: () => {} }} />);
    await expectAccessible(container);
    expect(within(container).getByText("Recent activity did not load")).toBeInTheDocument();
  });
});
