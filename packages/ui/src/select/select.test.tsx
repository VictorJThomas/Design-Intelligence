import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../test/axe.ts";
import { Field } from "../field/field.tsx";
import { Select, SelectGroup, SelectOption } from "./select.tsx";

const options = (
  <>
    <SelectGroup label="Plans">
      <SelectOption value="free" label="Free" description="For trying things out" />
      <SelectOption value="team" label="Team" description="Shared workspaces" />
    </SelectGroup>
    <SelectOption value="custom" label="Custom" />
  </>
);

describe("Select", () => {
  it("shows the placeholder, then the chosen label, by keyboard alone", async () => {
    const onValueChange = vi.fn();
    render(<Select aria-label="Plan" placeholder="Choose a plan" onValueChange={onValueChange}>{options}</Select>);
    const trigger = screen.getByRole("combobox", { name: "Plan" });
    expect(trigger).toHaveTextContent("Choose a plan");
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(await screen.findByRole("listbox")).toBeInTheDocument();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(onValueChange).toHaveBeenCalledWith("team");
    expect(trigger).toHaveTextContent("Team");
    expect(trigger).not.toHaveTextContent("Shared workspaces");
  });

  it("lists options with their descriptions", async () => {
    render(<Select aria-label="Plan" defaultValue="free">{options}</Select>);
    await userEvent.click(screen.getByRole("combobox"));
    const option = await screen.findByRole("option", { name: "Team" });
    expect(option).toHaveAccessibleDescription("Shared workspaces");
    expect(screen.getByText("Plans")).toBeInTheDocument();
  });

  it("is wired by Field: label, description and error", () => {
    render(<Field label="Plan" description="Billed monthly" error="Choose a plan" required><Select placeholder="Choose">{options}</Select></Field>);
    const trigger = screen.getByRole("combobox", { name: /Plan/ });
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(trigger).toHaveAttribute("aria-required", "true");
    expect(trigger).toHaveAccessibleDescription("Billed monthly Choose a plan");
  });

  it("stays focusable, will not open or change, and says why when unavailable", async () => {
    const onValueChange = vi.fn();
    render(<Select aria-label="Plan" defaultValue="free" onValueChange={onValueChange} unavailableReason="Contact sales to change plan">{options}</Select>);
    const trigger = screen.getByRole("combobox");
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard("{Enter}{ArrowDown}t");
    await userEvent.click(trigger);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(onValueChange).not.toHaveBeenCalled();
    expect(trigger).toHaveTextContent("Free");
    expect(trigger).toHaveAccessibleDescription("Contact sales to change plan");
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<Select aria-label="Plan" placeholder="Choose">{options}</Select>);
    await expectAccessible(container);
  });
});
