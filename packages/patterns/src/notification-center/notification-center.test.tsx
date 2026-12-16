import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../../ui/test/axe.ts";
import { NotificationCenter, type NotificationItem } from "./notification-center.tsx";

const now = new Date(2026, 2, 12, 15, 0);
const at = (day: number, h: number) => new Date(2026, 2, day, h, 0).toISOString();
const items: NotificationItem[] = [
  { id: "1", title: "Review requested", time: at(12, 14), read: false, action: { label: "Open review", onSelect: vi.fn() } },
  { id: "2", title: "Export finished", time: at(11, 9), read: false },
  { id: "3", title: "Invoice paid", time: at(9, 9), read: true },
];

function setMedia(wide: boolean) {
  window.matchMedia = ((query: string) => ({
    matches: wide, media: query, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false,
  })) as typeof window.matchMedia;
}
const setup = (props: Partial<React.ComponentProps<typeof NotificationCenter>> = {}) =>
  render(<NotificationCenter items={items} now={now} onMarkRead={vi.fn()} onMarkAllRead={vi.fn()} {...props} />);

describe("NotificationCenter", () => {
  it("shows the unread count in the bell's name and opens a popover on wide screens", async () => {
    setMedia(true);
    setup();
    await userEvent.click(screen.getByRole("button", { name: "Notifications, 2 unread" }));
    expect(await screen.findByRole("dialog", { name: "Notifications" })).toBeInTheDocument();
  });

  it("opens a drawer on narrow screens", async () => {
    setMedia(false);
    setup();
    await userEvent.click(screen.getByRole("button", { name: /Notifications/ }));
    const dialog = await screen.findByRole("dialog", { name: "Notifications" });
    expect(dialog).toHaveAttribute("data-side", "bottom");
  });

  it("groups by day and marks unread items in text, not only colour", async () => {
    setMedia(true);
    setup();
    await userEvent.click(screen.getByRole("button", { name: /Notifications/ }));
    expect(await screen.findByRole("region", { name: "Today" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Yesterday" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "9 March" })).toBeInTheDocument();
    expect(screen.getByText("Review requested").textContent).toBe("Unread: Review requested");
    expect(within(screen.getByRole("region", { name: "9 March" })).queryByText(/Unread/)).not.toBeInTheDocument();
  });

  it("marks one, or all, as read, and runs an item's action", async () => {
    setMedia(true);
    const onMarkRead = vi.fn();
    const onMarkAllRead = vi.fn();
    const onSelect = vi.fn();
    setup({ onMarkRead, onMarkAllRead, items: [{ ...items[0]!, action: { label: "Open review", onSelect } }, items[1]!] });
    await userEvent.click(screen.getByRole("button", { name: /Notifications/ }));
    await userEvent.click(await screen.findByRole("button", { name: "Mark as read: Review requested" }));
    expect(onMarkRead).toHaveBeenCalledWith("1");
    await userEvent.click(screen.getByRole("button", { name: "Open review" }));
    expect(onSelect).toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Mark all as read" }));
    expect(onMarkAllRead).toHaveBeenCalled();
  });

  it("hides mark all as read when nothing is unread, while loading and on failure", async () => {
    setMedia(true);
    const { rerender } = setup({ items: [items[2]!] });
    await userEvent.click(screen.getByRole("button", { name: "Notifications" }));
    await screen.findByRole("dialog");
    expect(screen.queryByRole("button", { name: "Mark all as read" })).not.toBeInTheDocument();
    rerender(<NotificationCenter items={items} status="loading" now={now} onMarkRead={vi.fn()} onMarkAllRead={vi.fn()} />);
    expect(screen.queryByRole("button", { name: "Mark all as read" })).not.toBeInTheDocument();
    rerender(<NotificationCenter items={items} status="error" now={now} onMarkRead={vi.fn()} onMarkAllRead={vi.fn()} />);
    expect(screen.queryByRole("button", { name: "Mark all as read" })).not.toBeInTheDocument();
  });

  it("has empty, loading and error states", async () => {
    setMedia(true);
    const { rerender } = setup({ items: [] });
    await userEvent.click(screen.getByRole("button", { name: "Notifications" }));
    expect(await screen.findByText("You're all caught up")).toBeInTheDocument();
    rerender(<NotificationCenter items={[]} status="loading" onMarkRead={vi.fn()} onMarkAllRead={vi.fn()} />);
    expect(screen.getByRole("status")).toHaveTextContent("Loading notifications");
    const onRetry = vi.fn();
    rerender(<NotificationCenter items={[]} status="error" onRetry={onRetry} onMarkRead={vi.fn()} onMarkAllRead={vi.fn()} />);
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalled();
  });

  it("closes with Escape and returns focus to the bell", async () => {
    setMedia(true);
    setup();
    const bell = screen.getByRole("button", { name: /Notifications/ });
    await userEvent.click(bell);
    await screen.findByRole("dialog");
    await userEvent.keyboard("{Escape}");
    expect(bell).toHaveFocus();
  });

  it("has no structural accessibility violations while open", async () => {
    setMedia(true);
    setup();
    await userEvent.click(screen.getByRole("button", { name: /Notifications/ }));
    await screen.findByRole("dialog");
    await expectAccessible();
  });
});
