import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { House, ListTodo } from "lucide-react";
import { expectAccessible } from "../../../ui/test/axe.ts";
import { AppShell } from "./app-shell.tsx";

const shell = (
  <AppShell
    brand="Northwind" brandMark="N" currentPath="/tasks/42" heading="Tasks"
    nav={[{ items: [{ label: "Home", href: "/", icon: <House aria-hidden /> }, { label: "Tasks", href: "/tasks", icon: <ListTodo aria-hidden />, count: 4 }] }]}
  >
    <p>Content</p>
  </AppShell>
);

describe("AppShell", () => {
  beforeEach(() => localStorage.clear());

  it("marks the parent of a child page as current, and nothing else", () => {
    render(shell);
    expect(screen.getByRole("link", { name: /Tasks/ })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
  });

  it("remembers the collapsed state and keeps link names when collapsed", async () => {
    const { unmount } = render(shell);
    await userEvent.click(screen.getByRole("button", { name: "Collapse sidebar" }));
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    unmount();
    render(shell);
    expect(screen.getByRole("button", { name: "Expand sidebar" })).toBeInTheDocument();
  });

  it("offers the same navigation in a dialog on small screens", async () => {
    render(shell);
    await userEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    const dialog = screen.getByRole("dialog", { name: "Navigation" });
    expect(within(dialog).getByRole("link", { name: /Tasks/ })).toHaveAttribute("href", "/tasks");
  });

  it("has a skip link and no structural violations", async () => {
    render(shell);
    await userEvent.tab();
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveFocus();
    await expectAccessible();
  });
});
