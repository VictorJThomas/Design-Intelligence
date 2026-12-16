import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../test/axe.ts";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip.tsx";

const setup = () =>
  render(
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild><button type="button">Archive</button></TooltipTrigger>
        <TooltipContent>Moves it out of the inbox</TooltipContent>
      </Tooltip>
    </TooltipProvider>,
  );

describe("Tooltip", () => {
  it("shows on keyboard focus and describes the trigger", async () => {
    setup();
    await userEvent.tab();
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Moves it out of the inbox");
    expect(screen.getByRole("button", { name: "Archive" })).toHaveAccessibleDescription("Moves it out of the inbox");
  });

  it("shows on hover and closes with Escape", async () => {
    setup();
    await userEvent.hover(screen.getByRole("button", { name: "Archive" }));
    expect(await screen.findByRole("tooltip")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("has no structural accessibility violations while open", async () => {
    setup();
    await userEvent.tab();
    await screen.findByRole("tooltip");
    await expectAccessible();
  });
});
