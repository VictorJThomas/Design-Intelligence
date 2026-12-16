import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../test/axe.ts";
import { Toaster, toast } from "./toast.tsx";

afterEach(() => act(() => { toast.dismiss(); }));

describe("Toast", () => {
  it("announces through a labelled live region", async () => {
    render(<Toaster />);
    act(() => { toast.success("Saved"); });
    expect(await screen.findByText("Saved")).toBeInTheDocument();
    const region = screen.getByRole("region", { name: /Notifications/ });
    expect(region).toHaveAttribute("aria-live", "polite");
    expect(region).toContainElement(screen.getByText("Saved"));
  });

  it("offers Undo for reversible actions and runs it once", async () => {
    const onUndo = vi.fn();
    render(<Toaster />);
    act(() => { toast.undo("Moved to trash", onUndo); });
    await userEvent.click(await screen.findByRole("button", { name: "Undo" }));
    expect(onUndo).toHaveBeenCalledOnce();
  });

  it("keeps errors until dismissed, and they can be dismissed", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      render(<Toaster />);
      act(() => { toast.error("Upload failed"); });
      expect(await screen.findByText("Upload failed")).toBeInTheDocument();
      await act(async () => { await vi.advanceTimersByTimeAsync(120_000); });
      expect(screen.getByText("Upload failed")).toBeInTheDocument();
      await userEvent.click(screen.getByRole("button", { name: /close/i }));
      await act(async () => { await vi.advanceTimersByTimeAsync(1000); });
      expect(screen.queryByText("Upload failed")).not.toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("has no structural accessibility violations", async () => {
    render(<Toaster />);
    act(() => { toast.undo("Archived", () => {}); });
    await screen.findByText("Archived");
    await expectAccessible();
  });
});
