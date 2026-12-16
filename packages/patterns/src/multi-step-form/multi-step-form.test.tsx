import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Field, Input } from "@di/ui";
import { expectAccessible } from "../../../ui/test/axe.ts";
import { MultiStepForm, type FormStep } from "./multi-step-form.tsx";

const steps: FormStep[] = [
  {
    id: "contact", title: "Contact", validate: (v) => ({ ...(v.name ? {} : { name: "Enter your name" }), ...(v.email ? {} : { email: "Enter your email" }) }),
    summary: (v) => [{ label: "Name", value: v.name ?? "" }, { label: "Email", value: v.email ?? "" }],
    render: ({ values, errors, set }) => (
      <>
        <Field label="Name" error={errors.name}><Input name="name" value={values.name ?? ""} onChange={(e) => set("name", e.target.value)} /></Field>
        <Field label="Email" error={errors.email}><Input name="email" value={values.email ?? ""} onChange={(e) => set("email", e.target.value)} /></Field>
      </>
    ),
  },
  {
    id: "plan", title: "Plan", validate: () => ({}),
    summary: (v) => [{ label: "Plan", value: v.plan ?? "" }],
    render: ({ values, set }) => <Field label="Plan"><Input name="plan" value={values.plan ?? ""} onChange={(e) => set("plan", e.target.value)} /></Field>,
  },
];

const setup = (onSubmit: (v: Record<string, string>) => Promise<void> = () => Promise.resolve()) =>
  render(<MultiStepForm title="Sign up" steps={steps} onSubmit={onSubmit} successTitle="You're in" submitLabel="Create account" />);

describe("MultiStepForm", () => {
  it("names the steps and the current progress", () => {
    setup();
    expect(screen.getByText("Step 1 of 3: Contact")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Progress" })).toBeInTheDocument();
  });

  it("blocks Continue with an error summary and focuses the first invalid field", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Fix these 2 problems");
    await waitFor(() => expect(screen.getByLabelText("Name")).toHaveFocus());
    expect(screen.getByLabelText("Name")).toBeInvalid();
    await userEvent.click(screen.getByRole("link", { name: "Enter your email" }));
    expect(screen.getByLabelText("Email")).toHaveFocus();
  });

  it("keeps entered data when going back, and moves focus to the new step heading", async () => {
    setup();
    await userEvent.type(screen.getByLabelText("Name"), "Mara");
    await userEvent.type(screen.getByLabelText("Email"), "m@example.com");
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByRole("heading", { name: "Plan" })).toHaveFocus();
    await userEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByLabelText("Name")).toHaveValue("Mara");
  });

  it("reviews, edits one step and returns to the review", async () => {
    setup();
    await userEvent.type(screen.getByLabelText("Name"), "Mara");
    await userEvent.type(screen.getByLabelText("Email"), "m@example.com");
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByRole("heading", { name: "Review your details" })).toBeInTheDocument();
    expect(screen.getByText("m@example.com")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Edit Contact" }));
    await userEvent.clear(screen.getByLabelText("Name"));
    await userEvent.type(screen.getByLabelText("Name"), "Mara O");
    await userEvent.click(screen.getByRole("button", { name: "Back to review" }));
    expect(screen.getByText("Mara O")).toBeInTheDocument();
  });

  async function toReview() {
    await userEvent.type(screen.getByLabelText("Name"), "Mara");
    await userEvent.type(screen.getByLabelText("Email"), "m@example.com");
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
  }

  it("submits and shows success", async () => {
    const onSubmit = vi.fn(() => Promise.resolve());
    setup(onSubmit);
    await toReview();
    await userEvent.click(screen.getByRole("button", { name: "Create account" }));
    expect(await screen.findByRole("heading", { name: "You're in" })).toBeInTheDocument();
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ name: "Mara" }));
  });

  it("shows a server failure, keeps the data and allows a retry", async () => {
    const onSubmit = vi.fn().mockRejectedValueOnce(new Error("That email is already registered.")).mockResolvedValueOnce(undefined);
    setup(onSubmit);
    await toReview();
    await userEvent.click(screen.getByRole("button", { name: "Create account" }));
    expect(await screen.findByText(/That email is already registered/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByRole("heading", { name: "You're in" })).toBeInTheDocument();
    expect(onSubmit).toHaveBeenCalledTimes(2);
  });

  it("marks the form busy and blocks a second submit while submitting", async () => {
    const onSubmit = vi.fn(() => new Promise<void>(() => {}));
    setup(onSubmit);
    await toReview();
    await userEvent.click(screen.getByRole("button", { name: "Create account" }));
    const button = screen.getByRole("button", { name: "Create account" });
    expect(button).toHaveAttribute("aria-busy", "true");
    await userEvent.click(button);
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it("can start on the review step in a given status", () => {
    render(<MultiStepForm title="Sign up" steps={steps} initialValues={{ name: "Mara" }} initialStep={2} initialStatus="failed" initialFailure="Server said no." onSubmit={vi.fn()} successTitle="Done" />);
    expect(screen.getByRole("heading", { name: "Review your details" })).toBeInTheDocument();
    expect(screen.getByText(/Server said no/)).toBeInTheDocument();
  });

  it("has no structural accessibility violations with errors showing", async () => {
    const { container } = setup();
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    await expectAccessible(container);
  });
});
