import { render, screen } from "@testing-library/react";
import { expectAccessible } from "../../test/axe.ts";
import { Button } from "../button/button.tsx";
import { EmptyState } from "./empty-state.tsx";

describe("EmptyState", () => {
  it("renders title, description and actions in order", () => {
    render(<EmptyState title="No projects yet" description="Create one to get started." actions={<Button variant="primary">New project</Button>} />);
    expect(screen.getByRole("heading", { name: "No projects yet" })).toBeVisible();
    expect(screen.getByText("Create one to get started.")).toBeVisible();
    expect(screen.getByRole("button", { name: "New project" })).toBeVisible();
  });

  it("uses a configurable heading level, h2 by default", () => {
    const { rerender } = render(<EmptyState title="Nothing here" />);
    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
    rerender(<EmptyState title="Nothing here" headingLevel={4} />);
    expect(screen.getByRole("heading", { level: 4 })).toBeInTheDocument();
  });

  it("marks the variant and hides decorative icons from assistive technology", () => {
    const { container } = render(<EmptyState variant="error" title="Could not load" />);
    expect(container.firstElementChild).toHaveAttribute("data-variant", "error");
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("accepts a custom media slot or none", () => {
    const { container, rerender } = render(<EmptyState title="Empty" media={<img alt="" src="x.png" />} />);
    expect(container.querySelector("img")).not.toBeNull();
    rerender(<EmptyState title="Empty" media={null} />);
    expect(container.querySelector("svg, img")).toBeNull();
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(
      <><EmptyState variant="first-use" title="A" description="B" /><EmptyState variant="no-results" title="C" /><EmptyState variant="error" title="D" /></>,
    );
    await expectAccessible(container);
  });
});
