import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../test/axe.ts";
import { Drawer, DrawerBody, DrawerContent, DrawerFooter, DrawerTrigger } from "./drawer.tsx";

const setup = (modal = true) =>
  render(
    <>
      <button type="button">Page action</button>
      <Drawer modal={modal}>
        <DrawerTrigger>Details</DrawerTrigger>
        <DrawerContent title="Invoice 1042" description="Read-only summary.">
          <DrawerBody><button type="button">Download</button></DrawerBody>
          <DrawerFooter><button type="button">Done</button></DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>,
  );

describe("Drawer", () => {
  it("opens as a named dialog, focuses inside, and returns focus on Escape", async () => {
    setup();
    const trigger = screen.getByRole("button", { name: "Details" });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "Invoice 1042" });
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("modal: keeps Tab inside the panel", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: "Details" }));
    const dialog = await screen.findByRole("dialog");
    for (let i = 0; i < 6; i++) {
      await userEvent.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
  });

  it("non-modal: stays open and the page stays usable", async () => {
    setup(false);
    await userEvent.click(screen.getByRole("button", { name: "Details" }));
    await screen.findByRole("dialog");
    const page = screen.getByRole("button", { name: "Page action" });
    await userEvent.click(page);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(page).toHaveFocus();
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("has no structural accessibility violations while open", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: "Details" }));
    await screen.findByRole("dialog");
    await expectAccessible();
  });
});
