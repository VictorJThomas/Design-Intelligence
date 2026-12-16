import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../../ui/test/axe.ts";
import { niceTicks, TrendChart, type TrendChartProps } from "./trend-chart.tsx";

const props: TrendChartProps = {
  title: "Visitors",
  labels: ["Mon", "Tue", "Wed", "Thu"],
  series: [
    { id: "now", label: "This week", values: [120, 180, 150, 210] },
    { id: "before", label: "Last week", values: [100, 140, null, 160], comparison: true },
  ],
};

describe("TrendChart", () => {
  it("picks sensible y ticks", () => {
    expect(niceTicks(210)).toEqual([0, 100, 200, 300]);
    expect(niceTicks(7)).toEqual([0, 2, 4, 6, 8]);
    expect(niceTicks(0)).toEqual([0, 1]);
  });

  it("reads values with the arrow keys and clears with Escape", async () => {
    render(<TrendChart {...props} />);
    const chart = screen.getByRole("slider", { name: /Visitors/ });
    await userEvent.tab();
    await userEvent.tab();
    expect(chart).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByText(/^Mon: This week 120, Last week 100$/)).toBeInTheDocument();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    expect(screen.getByText(/^Wed: This week 150, Last week no data$/)).toBeInTheDocument();
    await userEvent.keyboard("{End}");
    expect(screen.getByText(/^Thu:/)).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(screen.getByText(/arrow keys to read values/)).toBeInTheDocument();
  });

  it("offers the same data as a table and back", async () => {
    render(<TrendChart {...props} format={(v) => `${v} visits`} />);
    await userEvent.click(screen.getByRole("button", { name: "View as table" }));
    const table = screen.getByRole("table");
    expect(within(table).getByRole("columnheader", { name: "Last week" })).toBeInTheDocument();
    expect(within(table).getByRole("row", { name: /Wed 150 visits No data/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "View as chart" }));
    expect(screen.getByRole("slider", { name: /Visitors/ })).toBeInTheDocument();
  });

  it("lists every series in a legend", () => {
    render(<TrendChart {...props} type="bar" />);
    expect(screen.getByText("This week")).toBeInTheDocument();
    expect(screen.getByText("Last week")).toBeInTheDocument();
  });

  it("announces loading and handles empty data", () => {
    const { rerender } = render(<TrendChart {...props} loading />);
    expect(screen.getByRole("status")).toHaveTextContent("Loading Visitors");
    rerender(<TrendChart {...props} labels={[]} series={[]} />);
    expect(screen.getByText("No data for this period")).toBeInTheDocument();
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<TrendChart {...props} />);
    await expectAccessible(container);
  });
});
