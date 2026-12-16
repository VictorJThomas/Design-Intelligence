import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../../ui/test/axe.ts";
import { ReviewQueue, type ReviewItem } from "./review-queue.tsx";

const item = (id: string, risk: ReviewItem["risk"], kind: "person" | "agent" = "person"): ReviewItem => ({
  id, title: `Change ${id}`, author: { name: kind === "agent" ? "Tidy agent" : "Noor", kind }, why: `Because ${id}.`, source: { label: `Source ${id}`, href: `/s/${id}` },
  risk, before: `old ${id}`, after: `new ${id}`,
});
const items = [item("1", "low"), item("2", "medium", "agent"), item("3", "low"), item("4", "high")];

function setup(list = items) {
  const h = { onApprove: vi.fn(), onReject: vi.fn(), onApproveLowRisk: vi.fn() };
  render(<ReviewQueue items={list} decisions={[{ id: "d", title: "Old change", outcome: "rejected", by: "Dana", at: "2026-03-11T16:05:00", reason: "Still in progress" }]} {...h} />);
  return h;
}
const focusFirstRow = async () => { await userEvent.tab(); await userEvent.tab(); };
const rows = () => within(screen.getByRole("list", { name: "Proposals" })).getAllByRole("listitem");

describe("ReviewQueue", () => {
  it("shows before, after, why, source, author kind and risk in text", () => {
    setup();
    const row = rows()[1]!;
    expect(within(row).getByText("old 2").tagName).toBe("DEL");
    expect(within(row).getByText("new 2").tagName).toBe("INS");
    expect(within(row).getByText("Because 2.")).toBeInTheDocument();
    expect(within(row).getByRole("link", { name: /Source 2/ })).toHaveAttribute("href", "/s/2");
    expect(within(row).getByText(/Proposed by Tidy agent \(agent\)/)).toBeInTheDocument();
    expect(within(row).getByText("Medium risk")).toBeInTheDocument();
  });

  it("moves with j and k, and approves with a, only while a row is focused", async () => {
    const h = setup();
    await userEvent.keyboard("a");
    expect(h.onApprove).not.toHaveBeenCalled();
    await focusFirstRow();
    expect(rows()[0]).toHaveFocus();
    await userEvent.keyboard("j");
    expect(rows()[1]).toHaveFocus();
    await userEvent.keyboard("k");
    expect(rows()[0]).toHaveFocus();
    await userEvent.keyboard("a");
    expect(h.onApprove).toHaveBeenCalledWith("1");
  });

  it("does not treat shortcut keys as shortcuts while typing a reason", async () => {
    const h = setup();
    await focusFirstRow();
    await userEvent.keyboard("r");
    const reason = await screen.findByLabelText(/Reason for rejecting/);
    expect(reason).toHaveFocus();
    await userEvent.type(reason, "jkar");
    expect(h.onApprove).not.toHaveBeenCalled();
    expect(reason).toHaveValue("jkar");
  });

  it("requires a reason before rejecting, then records it", async () => {
    const h = setup();
    await userEvent.click(screen.getByRole("button", { name: "Reject Change 1" }));
    const submit = screen.getByRole("button", { name: "Reject proposal" });
    expect(submit).toHaveAccessibleDescription("Give a reason first");
    await userEvent.click(submit);
    expect(h.onReject).not.toHaveBeenCalled();
    await userEvent.type(screen.getByLabelText(/Reason for rejecting/), "Wrong wording");
    await userEvent.click(submit);
    expect(h.onReject).toHaveBeenCalledWith("1", "Wrong wording");
  });

  it("approves only low-risk items in a batch, after confirming", async () => {
    const h = setup();
    await userEvent.click(screen.getByRole("button", { name: "Approve all low risk (2)" }));
    const dialog = await screen.findByRole("alertdialog", { name: "Approve 2 low-risk proposals?" });
    expect(h.onApproveLowRisk).not.toHaveBeenCalled();
    await userEvent.click(within(dialog).getByRole("button", { name: "Approve 2" }));
    expect(h.onApproveLowRisk).toHaveBeenCalledWith(["1", "3"]);
  });

  it("makes batch approval unavailable, with a reason, when nothing is low risk", () => {
    setup([item("2", "medium"), item("4", "high")]);
    expect(screen.getByRole("button", { name: /Approve all low risk/ })).toHaveAccessibleDescription("No low-risk proposals waiting");
  });

  it("lists past decisions with reasons", () => {
    setup();
    const trail = screen.getByRole("region", { name: "Audit trail" });
    expect(within(trail).getByText("Rejected")).toBeInTheDocument();
    expect(within(trail).getByText("Reason: Still in progress")).toBeInTheDocument();
  });

  it("shows an empty state when the queue is clear", () => {
    setup([]);
    expect(screen.getByText("Nothing to review")).toBeInTheDocument();
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<ReviewQueue items={items} decisions={[]} onApprove={vi.fn()} onReject={vi.fn()} onApproveLowRisk={vi.fn()} />);
    await expectAccessible(container);
  });
});
