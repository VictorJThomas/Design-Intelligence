import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../../ui/test/axe.ts";
import { AiAssistant, type AiAssistantProps, type AssistantMessage, type Proposal } from "./ai-assistant.tsx";

const proposal = (state: Proposal["state"] = "proposed", extra: Partial<Proposal> = {}): Proposal => ({
  id: "p1", title: "Archive inactive customers", state, effect: "Sets status to Archived on 12 customers in Orders.",
  changes: [{ label: "Ada, status", before: "Active", after: "Archived" }], ...extra,
});
const answer = (extra: Partial<Extract<AssistantMessage, { role: "assistant" }>> = {}): AssistantMessage => ({
  id: "a1", role: "assistant", text: "12 customers are inactive.", ...extra,
});

function setup(overrides: Partial<AiAssistantProps> = {}) {
  const handlers = { onSend: vi.fn(), onStop: vi.fn(), onRetry: vi.fn(), onApprove: vi.fn(), onEdit: vi.fn(), onDiscard: vi.fn(), onUndo: vi.fn(), onToggle: vi.fn() };
  render(
    <>
      <button type="button">Page action</button>
      <AiAssistant
        open onOpenChange={vi.fn()} messages={[]} {...handlers}
        scope={{ readable: [{ id: "orders", label: "Orders", enabled: true }, { id: "billing", label: "Billing", enabled: false }], canPropose: true, onToggle: handlers.onToggle }}
        {...overrides}
      />
    </>,
  );
  return handlers;
}

describe("AiAssistant", () => {
  it("states what it can see and lets the person change it", async () => {
    const h = setup();
    expect(screen.getByText("Orders")).toBeInTheDocument();
    expect(screen.getByText(/never applies them alone/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Change scope" }));
    await userEvent.click(await screen.findByRole("checkbox", { name: "Billing" }));
    expect(h.onToggle).toHaveBeenCalledWith("billing", true);
  });

  it("marks answers as generated and lists linked sources, or says there are none", () => {
    setup({ messages: [answer({ sources: [{ id: "s", title: "Customers table", href: "/customers" }] }), answer({ id: "a2", noSources: true })] });
    expect(screen.getAllByText("Generated")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "Customers table" })).toHaveAttribute("href", "/customers");
    expect(screen.getByText(/No sources/)).toBeInTheDocument();
  });

  it("shows the diff with before and after in text", () => {
    setup({ messages: [answer({ proposal: proposal() })] });
    const card = screen.getByRole("region", { name: /Proposed change/ });
    expect(within(card).getByText("Active").tagName).toBe("DEL");
    expect(within(card).getByText("Archived").tagName).toBe("INS");
    expect(within(card).getByText("Not applied yet")).toBeInTheDocument();
  });

  it("never writes on Approve alone: it asks, showing the exact effect", async () => {
    const h = setup({ messages: [answer({ proposal: proposal() })] });
    await userEvent.click(screen.getByRole("button", { name: "Approve" }));
    const dialog = await screen.findByRole("alertdialog", { name: "Apply 1 change?" });
    expect(dialog).toHaveAccessibleDescription("Sets status to Archived on 12 customers in Orders.");
    expect(h.onApprove).not.toHaveBeenCalled();
    await userEvent.click(within(dialog).getByRole("button", { name: "Apply 1 change" }));
    expect(h.onApprove).toHaveBeenCalledWith("p1");
  });

  it("cancelling the confirmation applies nothing", async () => {
    const h = setup({ messages: [answer({ proposal: proposal() })] });
    await userEvent.click(screen.getByRole("button", { name: "Approve" }));
    await userEvent.click(await screen.findByRole("button", { name: "Cancel" }));
    expect(h.onApprove).not.toHaveBeenCalled();
  });

  it("edits and discards a proposal", async () => {
    const h = setup({ messages: [answer({ proposal: proposal() })] });
    await userEvent.click(screen.getByRole("button", { name: "Edit" }));
    await userEvent.click(screen.getByRole("button", { name: "Discard" }));
    expect(h.onEdit).toHaveBeenCalledWith("p1");
    expect(h.onDiscard).toHaveBeenCalledWith("p1");
  });

  it("offers undo after applying", async () => {
    const h = setup({ messages: [answer({ proposal: proposal("applied") })] });
    expect(screen.queryByRole("button", { name: "Approve" })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(h.onUndo).toHaveBeenCalledWith("p1");
  });

  it("explains a denied permission and offers no approval", () => {
    setup({ messages: [answer({ proposal: proposal("denied", { deniedReason: "Needs the Editor role." }) })] });
    expect(screen.getByText("Needs the Editor role.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Approve" })).not.toBeInTheDocument();
  });

  it("can be stopped while running, and a failed answer can be retried", async () => {
    const h = setup({ running: true, messages: [answer({ status: "failed" })] });
    await userEvent.click(screen.getByRole("button", { name: "Stop" }));
    expect(h.onStop).toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "Send" })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(h.onRetry).toHaveBeenCalledWith("a1");
  });

  it("sends a question with the button or Ctrl+Enter, and Send waits for text", async () => {
    const h = setup();
    expect(screen.getByRole("button", { name: "Send" })).toHaveAccessibleDescription("Write a question first");
    await userEvent.type(screen.getByLabelText("Ask a question"), "Who is inactive?");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(h.onSend).toHaveBeenCalledWith("Who is inactive?");
    await userEvent.type(screen.getByLabelText("Ask a question"), "Again{Control>}{Enter}{/Control}");
    expect(h.onSend).toHaveBeenCalledTimes(2);
  });

  it("is non-modal: the page stays interactive", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: "Page action" }));
    expect(screen.getByRole("dialog", { name: "Assistant" })).toBeInTheDocument();
  });

  it("has no structural accessibility violations", async () => {
    setup({ messages: [{ id: "u", role: "user", text: "Who?" }, answer({ sources: [{ id: "s", title: "Customers", href: "/c" }], proposal: proposal() })] });
    await expectAccessible();
  });
});
