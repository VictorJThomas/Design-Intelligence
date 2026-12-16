import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../test/axe.ts";
import { Button } from "./button.tsx";

describe("Button", () => {
  it("activates by click, Enter and Space", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it("does not submit a form unless asked to", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  it("blocks activation but stays focusable, and says why, when unavailable", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick} unavailableReason="Needs the Admin role">Invite</Button>);
    const button = screen.getByRole("button", { name: "Invite" });
    await userEvent.tab();
    expect(button).toHaveFocus();
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
    expect(button).toHaveAttribute("aria-disabled", "true");
    expect(button).toHaveAccessibleDescription("Needs the Admin role");
  });

  it("does not submit its form while loading, and keeps its name", async () => {
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
    render(<form onSubmit={onSubmit}><Button type="submit" loading>Pay</Button></form>);
    const button = screen.getByRole("button", { name: "Pay" });
    await userEvent.click(button);
    expect(onSubmit).not.toHaveBeenCalled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });

  it("renders as a link with asChild", () => {
    render(<Button asChild><a href="/docs">Docs</a></Button>);
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/docs");
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<><Button variant="primary">A</Button><Button loading>B</Button><Button unavailableReason="No">C</Button></>);
    await expectAccessible(container);
  });
});
