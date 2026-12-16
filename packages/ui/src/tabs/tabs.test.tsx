import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../test/axe.ts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs.tsx";

const setup = (variant: "underline" | "pill" = "underline") =>
  render(
    <Tabs defaultValue="open">
      <TabsList variant={variant} aria-label="Issues">
        <TabsTrigger value="open" count={12}>Open</TabsTrigger>
        <TabsTrigger value="closed">Closed</TabsTrigger>
        <TabsTrigger value="all">All</TabsTrigger>
      </TabsList>
      <TabsContent value="open">Open issues</TabsContent>
      <TabsContent value="closed">Closed issues</TabsContent>
      <TabsContent value="all">Every issue</TabsContent>
    </Tabs>,
  );

describe("Tabs", () => {
  it("selects the first tab, shows its panel, and includes the count in the name", () => {
    setup();
    expect(screen.getByRole("tab", { name: "Open 12" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Open issues");
  });

  it("moves with arrow keys, Home and End, and activates on focus", async () => {
    setup();
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Closed" })).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Closed issues");
    await userEvent.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "All" })).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: "Open 12" })).toHaveFocus();
  });

  it("changes panel on click", async () => {
    setup("pill");
    await userEvent.click(screen.getByRole("tab", { name: "All" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Every issue");
  });

  it("has no structural accessibility violations", async () => {
    const { container } = setup();
    await expectAccessible(container);
  });
});
