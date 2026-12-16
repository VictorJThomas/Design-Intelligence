import { render, screen } from "@testing-library/react";
import { expectAccessible } from "../../test/axe.ts";
import { Field, useFieldControl } from "./field.tsx";

const Probe = () => <input {...useFieldControl()} />;
const Control = Probe;

describe("Field", () => {
  it("labels the control and links description", () => {
    render(<Field label="Email" description="We only use it for receipts"><Probe /></Field>);
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toHaveAccessibleDescription("We only use it for receipts");
    expect(input).not.toHaveAttribute("aria-invalid");
  });

  it("marks the control invalid and describes it with the error, text plus icon", () => {
    render(<Field label="Email" description="Hint" error="Enter a valid email"><Probe /></Field>);
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Hint Enter a valid email");
    expect(screen.getByText("Enter a valid email").closest("p")?.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("announces an error that appears later through a polite live region", () => {
    const { rerender } = render(<Field label="Email"><Probe /></Field>);
    const region = document.querySelector("[aria-live]");
    expect(region).toHaveAttribute("aria-live", "polite");
    expect(region).toBeEmptyDOMElement();
    rerender(<Field label="Email" error="Required"><Probe /></Field>);
    expect(screen.getByText("Required").closest("[aria-live]")).toBe(region);
  });

  it("flags required with an aria-required control and a hidden asterisk, optional in words", () => {
    const { rerender } = render(<Field label="Name" required><Probe /></Field>);
    expect(screen.getByRole("textbox", { name: /Name/ })).toHaveAttribute("aria-required", "true");
    rerender(<Field label="Name" optional><Probe /></Field>);
    expect(screen.getByRole("textbox", { name: /Name \(optional\)/ })).not.toHaveAttribute("aria-required");
  });

  it("gives controls outside a Field no wiring", () => {
    render(<Control />);
    expect(screen.getByRole("textbox")).not.toHaveAttribute("id");
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<Field label="Email" description="Hint" error="Bad" required><Probe /></Field>);
    await expectAccessible(container);
  });
});
