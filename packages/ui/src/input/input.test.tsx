import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Search } from "lucide-react";
import { expectAccessible } from "../../test/axe.ts";
import { Field } from "../field/field.tsx";
import { Input } from "./input.tsx";

describe("Input", () => {
  it("accepts typing", async () => {
    render(<Input aria-label="Name" />);
    await userEvent.type(screen.getByRole("textbox", { name: "Name" }), "Ada");
    expect(screen.getByRole("textbox")).toHaveValue("Ada");
  });

  it("is wired by Field: label, description, error and required", () => {
    render(<Field label="Email" description="Used for receipts" error="Enter a valid email" required><Input type="email" /></Field>);
    const input = screen.getByRole("textbox", { name: /Email/ });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-required", "true");
    expect(input).toHaveAccessibleDescription("Used for receipts Enter a valid email");
  });

  it("supports invalid without a Field", () => {
    render(<Input aria-label="Code" invalid />);
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
  });

  it("merges its own aria-describedby with the Field's", () => {
    render(<><p id="extra">Extra</p><Field label="Tax id" description="Nine digits"><Input aria-describedby="extra" /></Field></>);
    expect(screen.getByRole("textbox")).toHaveAccessibleDescription("Extra Nine digits");
  });

  it("renders leading and trailing slots", () => {
    render(<Input aria-label="Search" leading={<Search aria-hidden data-testid="icon" />} trailing={<span>kg</span>} />);
    expect(screen.getByTestId("icon")).toBeInTheDocument();
    expect(screen.getByText("kg")).toBeInTheDocument();
  });

  it("stays focusable, rejects edits and says why when unavailable", async () => {
    render(<Input aria-label="Plan" defaultValue="Team" unavailableReason="Managed by your admin" />);
    const input = screen.getByRole("textbox", { name: "Plan" });
    await userEvent.tab();
    expect(input).toHaveFocus();
    await userEvent.keyboard("xyz");
    expect(input).toHaveValue("Team");
    expect(input).toHaveAccessibleDescription("Managed by your admin");
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<><Input aria-label="A" numeric /><Input aria-label="B" invalid /><Input aria-label="C" unavailableReason="No" /></>);
    await expectAccessible(container);
  });
});
