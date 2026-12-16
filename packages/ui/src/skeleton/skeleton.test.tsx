import { render, screen } from "@testing-library/react";
import { expectAccessible } from "../../test/axe.ts";
import { Skeleton, SkeletonGroup } from "./skeleton.tsx";

describe("Skeleton", () => {
  it("is hidden from assistive technology", () => {
    const { container } = render(<Skeleton data-testid="s" />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });

  it("exposes a single Loading status for the whole group", () => {
    render(<SkeletonGroup><Skeleton /><Skeleton shape="text" /><Skeleton shape="circle" /></SkeletonGroup>);
    expect(screen.getAllByRole("status")).toHaveLength(1);
    expect(screen.getByRole("status")).toHaveTextContent("Loading");
    expect(screen.getByRole("status")).toHaveAccessibleName("");
  });

  it("allows a more specific message", () => {
    render(<SkeletonGroup label="Loading invoices"><Skeleton /></SkeletonGroup>);
    expect(screen.getByRole("status")).toHaveTextContent("Loading invoices");
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(<SkeletonGroup><Skeleton /><Skeleton shape="text" /></SkeletonGroup>);
    await expectAccessible(container);
  });
});
