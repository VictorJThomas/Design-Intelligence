import { render, screen, within } from "@testing-library/react";
import { expectAccessible } from "../../../ui/test/axe.ts";
import { ActivityFeed, relativeTime, type ActivityEvent } from "./activity-feed.tsx";

const now = new Date(2026, 10, 18, 15, 0);
const at = (days: number, hours: number) => new Date(2026, 10, 18 - days, hours, 0).toISOString();
const events: ActivityEvent[] = [
  { id: "1", actor: "Priya Nair", verb: "moved", object: { label: "Q3 launch plan", href: "/docs/q3" }, detail: "to Review", at: at(0, 13) },
  { id: "2", actor: "Tomas Berg", verb: "commented on", object: { label: "Pricing page copy" }, at: at(0, 9) },
  { id: "3", actor: "Amara Okafor", verb: "approved", object: { label: "Invoice template" }, at: at(1, 16) },
  { id: "4", actor: "Lena Fischer", verb: "archived", object: { label: "Old onboarding" }, at: at(5, 10) },
];

describe("ActivityFeed", () => {
  it("states who did what to which object", () => {
    render(<ActivityFeed events={events} now={now} />);
    const item = screen.getAllByRole("listitem")[0]!;
    expect(item).toHaveTextContent("Priya Nair moved Q3 launch plan");
    expect(within(item).getByRole("link", { name: "Q3 launch plan" })).toHaveAttribute("href", "/docs/q3");
  });

  it("groups by day under headings", () => {
    render(<ActivityFeed events={events} now={now} />);
    const headings = screen.getAllByRole("heading").map((h) => h.textContent);
    expect(headings.slice(0, 2)).toEqual(["Today", "Yesterday"]);
    expect(headings).toHaveLength(3);
  });

  it("shows relative time with the absolute time in a time element", () => {
    render(<ActivityFeed events={events} now={now} />);
    const time = screen.getByText("2 hours ago");
    expect(time.tagName).toBe("TIME");
    expect(time).toHaveAttribute("datetime", events[0]!.at);
    expect(time).toHaveAttribute("title", expect.stringMatching(/Nov 18, 2026/));
  });

  it("formats relative time", () => {
    expect(relativeTime(new Date(now.getTime() - 20_000), now)).toBe("just now");
    expect(relativeTime(new Date(now.getTime() - 5 * 60_000), now)).toBe("5 minutes ago");
    expect(relativeTime(new Date(now.getTime() - 86_400_000), now)).toBe("yesterday");
  });

  it("announces loading and explains an empty feed", () => {
    const { rerender } = render(<ActivityFeed events={[]} loading />);
    expect(screen.getByRole("status")).toHaveTextContent("Loading activity");
    rerender(<ActivityFeed events={[]} />);
    expect(screen.getByRole("heading", { name: "No activity yet" })).toBeInTheDocument();
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<ActivityFeed events={events} now={now} />);
    await expectAccessible(container);
  });
});
