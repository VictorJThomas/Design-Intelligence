import { render, screen } from "@testing-library/react";
import { expectAccessible } from "../../../ui/test/axe.ts";
import { KpiCards, type KpiFigure } from "./kpi-cards.tsx";

const figures: KpiFigure[] = [
  { id: "rev", label: "Revenue", value: "$48,200", change: { direction: "up", amount: "12.4%", sentiment: "good" }, comparison: "vs previous 30 days", trend: [3, 4, 4, 6, 7] },
  { id: "churn", label: "Churn", value: "3.1%", change: { direction: "up", amount: "0.6 pts", sentiment: "bad" }, comparison: "vs previous 30 days" },
  { id: "nps", label: "Satisfaction", value: "41", change: { direction: "flat", amount: "0", sentiment: "neutral" } },
  { id: "refunds", label: "Refunds", value: null },
];

describe("KpiCards", () => {
  it("pairs every label with its value", () => {
    render(<KpiCards figures={figures} />);
    expect(screen.getByText("Revenue").nextElementSibling).toHaveTextContent("$48,200");
    expect(screen.getByText("Churn").nextElementSibling).toHaveTextContent("3.1%");
  });

  it("writes the direction in words and states what it means, so a rise can be bad", () => {
    render(<KpiCards figures={figures} />);
    expect(screen.getByText(/Up 12.4%/)).toHaveTextContent("Up 12.4%, favourable");
    expect(screen.getByText(/Up 0.6 pts/)).toHaveTextContent("Up 0.6 pts, unfavourable");
    expect(screen.getByText("No change")).toBeInTheDocument();
    expect(screen.getAllByText("vs previous 30 days")).toHaveLength(2);
  });

  it("says when there is no data instead of showing zero", () => {
    render(<KpiCards figures={figures} />);
    expect(screen.getByText("Refunds").nextElementSibling).toHaveTextContent("No data");
  });

  it("announces loading once", () => {
    render(<KpiCards figures={[]} loading />);
    expect(screen.getByRole("status")).toHaveTextContent("Loading key figures");
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<KpiCards figures={figures} featured />);
    await expectAccessible(container);
  });
});
