import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../test/axe.ts";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.tsx";

const setup = () =>
  render(
    <Popover>
      <PopoverTrigger>Filters</PopoverTrigger>
      <PopoverContent title="Filter results">
        <label>Status <input /></label>
      </PopoverContent>
    </Popover>,
  );

describe("Popover", () => {
  it("opens, is named by its title, and closes with Escape returning focus to the trigger", async () => {
    setup();
    const trigger = screen.getByRole("button", { name: "Filters" });
    await userEvent.click(trigger);
    expect(await screen.findByRole("dialog", { name: "Filter results" })).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("moves focus into the panel", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: "Filters" }));
    await screen.findByRole("dialog");
    await userEvent.tab();
    expect(screen.getByLabelText("Status")).toHaveFocus();
  });

  it("can be named by aria-label instead of a title", async () => {
    render(<Popover defaultOpen><PopoverTrigger>Open</PopoverTrigger><PopoverContent aria-label="Quick note">x</PopoverContent></Popover>);
    expect(await screen.findByRole("dialog", { name: "Quick note" })).toBeInTheDocument();
  });

  it("renders in the given container", async () => {
    const host = document.createElement("div");
    document.body.append(host);
    render(<Popover defaultOpen><PopoverTrigger>Open</PopoverTrigger><PopoverContent title="T" container={host}>x</PopoverContent></Popover>);
    expect(host).toContainElement(await screen.findByRole("dialog"));
  });

  it("has no structural accessibility violations while open", async () => {
    render(<Popover defaultOpen><PopoverTrigger>Filters</PopoverTrigger><PopoverContent title="Filter results"><input aria-label="Status" /></PopoverContent></Popover>);
    await screen.findByRole("dialog");
    await expectAccessible();
  });
});
