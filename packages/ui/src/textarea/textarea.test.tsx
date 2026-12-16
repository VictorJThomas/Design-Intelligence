import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../test/axe.ts";
import { Field } from "../field/field.tsx";
import { Textarea } from "./textarea.tsx";

describe("Textarea", () => {
  it("accepts multi-line typing", async () => {
    render(<Textarea aria-label="Notes" />);
    await userEvent.type(screen.getByRole("textbox", { name: "Notes" }), "one{Enter}two");
    expect(screen.getByRole("textbox")).toHaveValue("one\ntwo");
  });

  it("is wired by Field", () => {
    render(<Field label="Bio" description="Short" error="Too long"><Textarea /></Field>);
    const area = screen.getByRole("textbox", { name: "Bio" });
    expect(area).toHaveAttribute("aria-invalid", "true");
    expect(area).toHaveAccessibleDescription("Short Too long");
  });

  it("starts at minRows for browsers without field-sizing", () => {
    render(<Textarea aria-label="Notes" minRows={5} />);
    expect(screen.getByRole("textbox")).toHaveAttribute("rows", "5");
  });

  it("stays focusable, rejects edits and says why when unavailable", async () => {
    render(<Textarea aria-label="Notes" defaultValue="Locked" unavailableReason="Archived project" />);
    const area = screen.getByRole("textbox");
    await userEvent.tab();
    expect(area).toHaveFocus();
    await userEvent.keyboard("abc");
    expect(area).toHaveValue("Locked");
    expect(area).toHaveAccessibleDescription("Archived project");
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<Textarea aria-label="Notes" invalid />);
    await expectAccessible(container);
  });
});
