import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Bold } from "lucide-react";
import { expectAccessible } from "../../test/axe.ts";
import { IconButton } from "./icon-button.tsx";

describe("IconButton", () => {
  it("is named by its label and activates by click and keyboard", async () => {
    const onClick = vi.fn();
    render(<IconButton label="Bold" onClick={onClick}><Bold aria-hidden /></IconButton>);
    const button = screen.getByRole("button", { name: "Bold" });
    expect(button).toHaveAttribute("title", "Bold");
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it("exposes toggle state through aria-pressed", () => {
    const { rerender } = render(<IconButton label="Bold" pressed={false}><Bold aria-hidden /></IconButton>);
    expect(screen.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "false");
    rerender(<IconButton label="Bold" pressed><Bold aria-hidden /></IconButton>);
    expect(screen.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "true");
  });

  it("has no pressed state unless asked", () => {
    render(<IconButton label="Bold"><Bold aria-hidden /></IconButton>);
    expect(screen.getByRole("button")).not.toHaveAttribute("aria-pressed");
  });

  it("stays focusable, blocks activation and keeps its name when unavailable", async () => {
    const onClick = vi.fn();
    render(<IconButton label="Delete" unavailableReason="Nothing selected" onClick={onClick}><Bold aria-hidden /></IconButton>);
    const button = screen.getByRole("button", { name: "Delete" });
    await userEvent.tab();
    expect(button).toHaveFocus();
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
    expect(button).toHaveAccessibleDescription("Nothing selected");
  });

  it("blocks activation and keeps its name while loading", async () => {
    const onClick = vi.fn();
    render(<IconButton label="Save" loading onClick={onClick}><Bold aria-hidden /></IconButton>);
    const button = screen.getByRole("button", { name: "Save" });
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(
      <><IconButton label="A"><Bold aria-hidden /></IconButton><IconButton label="B" variant="secondary" pressed><Bold aria-hidden /></IconButton></>,
    );
    await expectAccessible(container);
  });
});
