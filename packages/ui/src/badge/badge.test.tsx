import { render, screen } from "@testing-library/react";
import { expectAccessible } from "../../test/axe.ts";
import { Badge } from "./badge.tsx";

describe("Badge", () => {
  it("always carries its meaning as text, with or without the dot", () => {
    render(<><Badge tone="danger" dot>Failed</Badge><Badge tone="success">Paid</Badge></>);
    expect(screen.getByText("Failed")).toBeVisible();
    expect(screen.getByText("Paid")).toBeVisible();
  });

  it("hides the decorative dot from assistive technology", () => {
    render(<Badge dot>Draft</Badge>);
    expect(screen.getByText("Draft").querySelector("[aria-hidden='true']")).not.toBeNull();
    expect(screen.getByText("Draft")).toHaveTextContent(/^Draft$/);
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(
      <>{(["neutral", "success", "warning", "danger", "info", "accent"] as const).map((tone) => <Badge key={tone} tone={tone} dot>{tone}</Badge>)}</>,
    );
    await expectAccessible(container);
  });
});
