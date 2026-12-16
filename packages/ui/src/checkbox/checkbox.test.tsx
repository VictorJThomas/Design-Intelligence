import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../test/axe.ts";
import { Checkbox } from "./checkbox.tsx";

describe("Checkbox", () => {
  it("toggles by Space and by clicking anywhere on the row, description included", async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox label="Email me" description="Weekly digest only" onCheckedChange={onCheckedChange} />);
    const box = screen.getByRole("checkbox", { name: "Email me" });
    expect(box).toHaveAccessibleDescription("Weekly digest only");
    await userEvent.tab();
    await userEvent.keyboard(" ");
    expect(box).toBeChecked();
    await userEvent.click(screen.getByText("Weekly digest only"));
    expect(box).not.toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledTimes(2);
  });

  it("reports the indeterminate state", () => {
    render(<Checkbox label="Select all" checked="indeterminate" />);
    expect(screen.getByRole("checkbox")).toBePartiallyChecked();
  });

  it("works without a visible label when named", () => {
    render(<Checkbox aria-label="Select row 3" />);
    expect(screen.getByRole("checkbox", { name: "Select row 3" })).not.toBeChecked();
  });

  it("stays focusable, does not toggle and says why when unavailable", async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox label="Share publicly" unavailableReason="Your plan does not allow it" onCheckedChange={onCheckedChange} />);
    const box = screen.getByRole("checkbox", { name: "Share publicly" });
    await userEvent.tab();
    expect(box).toHaveFocus();
    await userEvent.keyboard(" ");
    await userEvent.click(screen.getByText("Share publicly"));
    expect(box).not.toBeChecked();
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(box).toHaveAccessibleDescription("Your plan does not allow it");
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<><Checkbox label="A" description="B" /><Checkbox label="C" checked="indeterminate" /><Checkbox aria-label="D" /></>);
    await expectAccessible(container);
  });
});
