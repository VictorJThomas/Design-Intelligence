import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Pencil } from "lucide-react";
import { expectAccessible } from "../../test/axe.ts";
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup,
  DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger,
} from "./dropdown-menu.tsx";

function Example({ onRename = vi.fn(), onDuplicate = vi.fn(), onSort = vi.fn() }: { onRename?: () => void; onDuplicate?: () => void; onSort?: (value: string) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Project</DropdownMenuLabel>
        <DropdownMenuItem icon={<Pencil />} shortcut="Ctrl+R" onSelect={onRename}>Rename</DropdownMenuItem>
        <DropdownMenuItem unavailableReason="Needs the Editor role" onSelect={onDuplicate}>Duplicate</DropdownMenuItem>
        <DropdownMenuCheckboxItem checked>Show archived</DropdownMenuCheckboxItem>
        <DropdownMenuRadioGroup value="name" onValueChange={onSort}>
          <DropdownMenuRadioItem value="name">Sort by name</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="date">Sort by date</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Move to</DropdownMenuSubTrigger>
          <DropdownMenuSubContent><DropdownMenuItem>Archive</DropdownMenuItem></DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem tone="danger">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

describe("DropdownMenu", () => {
  it("opens from the keyboard, moves with arrows, selects with Enter, and returns focus", async () => {
    const onRename = vi.fn();
    render(<Example onRename={onRename} />);
    const trigger = screen.getByRole("button", { name: "Actions" });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    expect(await screen.findByRole("menu")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: /Rename/ })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: /Duplicate/ })).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}{Enter}");
    expect(onRename).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("closes with Escape", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Actions" }));
    await screen.findByRole("menu");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("jumps by type-ahead", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Actions" }));
    await screen.findByRole("menu");
    await userEvent.keyboard("del");
    expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveFocus();
  });

  it("keeps an unavailable item focusable, explains why, and does not run it", async () => {
    const onDuplicate = vi.fn();
    render(<Example onDuplicate={onDuplicate} />);
    await userEvent.click(screen.getByRole("button", { name: "Actions" }));
    const item = await screen.findByRole("menuitem", { name: /Duplicate/ });
    expect(item).toHaveAttribute("aria-disabled", "true");
    expect(item).toHaveAccessibleDescription("Needs the Editor role");
    await userEvent.click(item);
    expect(onDuplicate).not.toHaveBeenCalled();
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("shows checkbox and radio state and reports a radio change", async () => {
    const onSort = vi.fn();
    render(<Example onSort={onSort} />);
    await userEvent.click(screen.getByRole("button", { name: "Actions" }));
    expect(await screen.findByRole("menuitemcheckbox", { name: "Show archived" })).toBeChecked();
    expect(screen.getByRole("menuitemradio", { name: "Sort by name" })).toBeChecked();
    await userEvent.click(screen.getByRole("menuitemradio", { name: "Sort by date" }));
    expect(onSort).toHaveBeenCalledWith("date");
  });

  it("opens a submenu with ArrowRight", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Actions" }));
    const sub = await screen.findByRole("menuitem", { name: "Move to" });
    sub.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(await screen.findByRole("menuitem", { name: "Archive" })).toBeInTheDocument();
  });

  it("has no structural accessibility violations while open", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Actions" }));
    await screen.findByRole("menu");
    await expectAccessible();
  });
});
