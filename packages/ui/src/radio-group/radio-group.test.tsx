import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../test/axe.ts";
import { Field } from "../field/field.tsx";
import { RadioGroup, RadioGroupItem } from "./radio-group.tsx";

const items = (
  <>
    <RadioGroupItem value="email" label="Email" description="Arrives within a minute" />
    <RadioGroupItem value="sms" label="Text message" />
    <RadioGroupItem value="post" label="Post" unavailableReason="Not available in your region" />
  </>
);

describe("RadioGroup", () => {
  it("moves and selects with arrow keys, and describes items", async () => {
    const onValueChange = vi.fn();
    render(<RadioGroup aria-label="Contact method" defaultValue="email" onValueChange={onValueChange}>{items}</RadioGroup>);
    expect(screen.getByRole("radio", { name: "Email" })).toHaveAccessibleDescription("Arrives within a minute");
    await userEvent.tab();
    expect(screen.getByRole("radio", { name: "Email" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(screen.getByRole("radio", { name: "Text message" })).toHaveFocus());
    await userEvent.keyboard(" ");
    expect(screen.getByRole("radio", { name: "Text message" })).toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith("sms");
  });

  it("selects by clicking the label text", async () => {
    render(<RadioGroup aria-label="Contact method">{items}</RadioGroup>);
    await userEvent.click(screen.getByText("Text message"));
    expect(screen.getByRole("radio", { name: "Text message" })).toBeChecked();
  });

  it("cannot choose an unavailable item and explains why", async () => {
    render(<RadioGroup aria-label="Contact method" defaultValue="email">{items}</RadioGroup>);
    const post = screen.getByRole("radio", { name: "Post" });
    await userEvent.click(post);
    expect(post).not.toBeChecked();
    expect(post).toHaveAccessibleDescription("Not available in your region");
  });

  it("supports a horizontal orientation", () => {
    render(<RadioGroup aria-label="Size" orientation="horizontal">{items}</RadioGroup>);
    expect(screen.getByRole("radiogroup")).toHaveAttribute("aria-orientation", "horizontal");
  });

  it("is named and described by Field", () => {
    render(<Field label="Contact method" description="Pick one" error="Choose how we reach you"><RadioGroup>{items}</RadioGroup></Field>);
    const group = screen.getByRole("radiogroup", { name: "Contact method" });
    expect(group).toHaveAccessibleDescription("Pick one Choose how we reach you");
    expect(group).toHaveAttribute("aria-invalid", "true");
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<RadioGroup aria-label="Contact method" defaultValue="sms">{items}</RadioGroup>);
    await expectAccessible(container);
  });
});
