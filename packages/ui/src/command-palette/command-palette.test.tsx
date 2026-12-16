import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FilePlus } from "lucide-react";
import { expectAccessible } from "../../test/axe.ts";
import { CommandPalette, useCommandPalette, type SemanticAction } from "./command-palette.tsx";

const make = (run = vi.fn()): SemanticAction[] => [
  { id: "new", label: "New document", group: "Create", shortcut: "Ctrl+N", keywords: ["add"], icon: <FilePlus />, run },
  { id: "invite", label: "Invite teammate", group: "Team", run: vi.fn() },
  { id: "billing", label: "Open billing", group: "Team", run: vi.fn(), unavailableReason: "Only owners can see billing" },
];

function Harness({ actions }: { actions: SemanticAction[] }) {
  const palette = useCommandPalette();
  return (
    <>
      <p>Page</p>
      <CommandPalette {...palette} actions={actions} />
    </>
  );
}

describe("CommandPalette", () => {
  it("puts an exact label before longer labels and keyword matches", async () => {
    const actions = ["Icon button", "Dialog", "Button"].map((label) => ({ id: label, label, keywords: label === "Dialog" ? ["button"] : [], run: vi.fn() }));
    render(<CommandPalette open onOpenChange={() => {}} actions={actions} />);
    await userEvent.type(screen.getByRole("combobox"), "button");
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["Button", "Icon button", "Dialog"]);
  });

  it("opens with Ctrl+K and again toggles closed", async () => {
    render(<Harness actions={make()} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.keyboard("{Control>}k{/Control}");
    expect(await screen.findByRole("dialog", { name: "Command palette" })).toBeInTheDocument();
    expect(screen.getByRole("combobox")).toHaveFocus();
    await userEvent.keyboard("{Control>}k{/Control}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens with Cmd+K and closes with Escape", async () => {
    render(<Harness actions={make()} />);
    await userEvent.keyboard("{Meta>}k{/Meta}");
    await screen.findByRole("dialog");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows groups, shortcuts and filters by label and keywords", async () => {
    render(<Harness actions={make()} />);
    await userEvent.keyboard("{Control>}k{/Control}");
    expect(await screen.findByText("Create")).toBeInTheDocument();
    expect(screen.getByText("Ctrl+N")).toBeInTheDocument();
    await userEvent.keyboard("add");
    expect(screen.getByRole("option", { name: /New document/ })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: /Invite teammate/ })).not.toBeInTheDocument();
  });

  it("runs the highlighted action with Enter and closes", async () => {
    const run = vi.fn();
    render(<Harness actions={make(run)} />);
    await userEvent.keyboard("{Control>}k{/Control}");
    await screen.findByRole("dialog");
    await userEvent.keyboard("{Enter}");
    expect(run).toHaveBeenCalledOnce();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("navigates with arrow keys", async () => {
    render(<Harness actions={make()} />);
    await userEvent.keyboard("{Control>}k{/Control}");
    await screen.findByRole("dialog");
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("option", { name: /Invite teammate/ })).toHaveAttribute("aria-selected", "true");
  });

  it("explains an unavailable action and does not run it", async () => {
    const actions = make();
    render(<Harness actions={actions} />);
    await userEvent.keyboard("{Control>}k{/Control}");
    const option = await screen.findByRole("option", { name: /Open billing/ });
    expect(option).toHaveAccessibleDescription("Only owners can see billing");
    await userEvent.click(option);
    expect(actions[2]!.run).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("shows an empty state", async () => {
    render(<Harness actions={make()} />);
    await userEvent.keyboard("{Control>}k{/Control}");
    await screen.findByRole("dialog");
    await userEvent.keyboard("zzzz");
    expect(screen.getByText("No matching commands")).toBeInTheDocument();
  });

  it("shows a loading state instead of the empty state", async () => {
    render(<CommandPalette open onOpenChange={() => {}} actions={[]} loading />);
    expect(await screen.findByText("Loading…")).toBeInTheDocument();
    expect(screen.queryByText("No matching commands")).not.toBeInTheDocument();
  });

  it("has no structural accessibility violations while open", async () => {
    render(<CommandPalette open onOpenChange={() => {}} actions={make()} />);
    await screen.findByRole("dialog");
    await expectAccessible();
  });
});
