import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@di/ui";
import { useState } from "react";
import { AiAssistant, type AiAssistantProps, type AssistantMessage, type Proposal } from "./ai-assistant.tsx";

const meta = { title: "Patterns/AI assistant", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const proposal = (state: Proposal["state"], extra: Partial<Proposal> = {}): Proposal => ({
  id: "p1", title: "Archive inactive customers", state,
  effect: "Sets status to Archived on 12 customers in Orders. Nobody is notified and you can undo this for 30 days.",
  changes: [
    { label: "Ada Lindqvist, status", before: "Active", after: "Archived" },
    { label: "Noor Haddad, status", before: "Active", after: "Archived" },
    { label: "10 more customers, status", before: "Active", after: "Archived" },
  ],
  ...extra,
});

const answer: AssistantMessage = {
  id: "a1", role: "assistant", text: "12 customers have placed no order in the last 180 days. I can archive them so they stop appearing in active reports.",
  sources: [{ id: "s1", title: "Customers, last order date", href: "#customers" }, { id: "s2", title: "Retention policy", href: "#policy" }],
};

function Example({ messages, running = false, scopeOff = false }: { messages: AssistantMessage[]; running?: boolean; scopeOff?: boolean }) {
  const [readable, setReadable] = useState([
    { id: "orders", label: "Orders", enabled: true },
    { id: "customers", label: "Customers", enabled: !scopeOff },
    { id: "billing", label: "Billing", enabled: false },
  ]);
  const noop = () => {};
  const props: AiAssistantProps = {
    open: true, onOpenChange: noop, scope: { readable, canPropose: true, onToggle: (id, enabled) => setReadable(readable.map((r) => (r.id === id ? { ...r, enabled } : r))) },
    messages, running, onSend: noop, onStop: noop, onRetry: noop, onApprove: noop, onEdit: noop, onDiscard: noop, onUndo: noop,
  };
  return (
    <div className="p-6">
      <p className="text-body text-secondary">The page stays usable while the panel is open.</p>
      <Button className="mt-3">Page action</Button>
      <AiAssistant {...props} />
    </div>
  );
}

const ask: AssistantMessage = { id: "u1", role: "user", text: "Which customers have gone quiet?" };

export const Empty: Story = { render: () => <Example messages={[]} /> };
export const AnswerWithSources: Story = { render: () => <Example messages={[ask, answer]} /> };
export const AnswerWithoutSources: Story = { render: () => <Example messages={[ask, { id: "a2", role: "assistant", text: "A common approach is to archive accounts after a long period of inactivity.", noSources: true }]} /> };
export const ProposedChange: Story = { render: () => <Example messages={[ask, { ...answer, proposal: proposal("proposed") }]} /> };
export const Applying: Story = { render: () => <Example messages={[ask, { ...answer, proposal: proposal("applying") }]} /> };
export const AppliedWithUndo: Story = { render: () => <Example messages={[ask, { ...answer, proposal: proposal("applied") }]} /> };
export const PermissionDenied: Story = { render: () => <Example messages={[ask, { ...answer, proposal: proposal("denied", { deniedReason: "Archiving customers needs the Editor role in Orders. Ask a workspace owner." }) }]} /> };
export const Running: Story = { render: () => <Example running messages={[ask]} /> };
export const Failed: Story = { render: () => <Example messages={[ask, { id: "a3", role: "assistant", text: "I could not finish reading your orders.", status: "failed" }]} /> };
export const ReducedScope: Story = { render: () => <Example scopeOff messages={[]} /> };
