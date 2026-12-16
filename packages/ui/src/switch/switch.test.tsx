import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../test/axe.ts";
import { Switch } from "./switch.tsx";

describe("Switch", () => {
  it("toggles by Space and by clicking its row", async () => {
    const onCheckedChange = vi.fn();
    render(<Switch label="Dark mode" description="Follows your system by default" onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole("switch", { name: "Dark mode" });
    expect(control).toHaveAccessibleDescription("Follows your system by default");
    await userEvent.tab();
    await userEvent.keyboard(" ");
    expect(control).toBeChecked();
    await userEvent.click(screen.getByText("Dark mode"));
    expect(control).not.toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledTimes(2);
  });

  it("is busy and ignores toggles while pending, but stays focusable", async () => {
    const onCheckedChange = vi.fn();
    render(<Switch label="Notifications" pending onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole("switch", { name: "Notifications" });
    expect(control).toHaveAttribute("aria-busy", "true");
    await userEvent.tab();
    expect(control).toHaveFocus();
    await userEvent.keyboard(" ");
    await userEvent.click(control);
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("does not toggle and says why when unavailable", async () => {
    render(<Switch label="SSO" unavailableReason="Enterprise plan only" />);
    const control = screen.getByRole("switch", { name: "SSO" });
    await userEvent.click(control);
    expect(control).not.toBeChecked();
    expect(control).toHaveAccessibleDescription("Enterprise plan only");
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<><Switch label="A" description="B" /><Switch label="C" pending /><Switch aria-label="D" /></>);
    await expectAccessible(container);
  });
});
