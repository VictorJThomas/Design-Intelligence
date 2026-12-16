import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox, Field, Input, Select, SelectOption } from "@di/ui";
import { MultiStepForm, type FormStep } from "./multi-step-form.tsx";

const meta = { title: "Patterns/Multi-step form", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const steps: FormStep[] = [
  {
    id: "contact", title: "Contact details", description: "We use this to send your booking confirmation.",
    validate: (v) => ({
      ...(v.name?.trim() ? {} : { name: "Enter your full name" }),
      ...(/^\S+@\S+\.\S+$/.test(v.email ?? "") ? {} : { email: "Enter an email address, for example mara@example.com" }),
    }),
    summary: (v) => [{ label: "Name", value: v.name ?? "" }, { label: "Email", value: v.email ?? "" }],
    render: ({ values, errors, set }) => (
      <>
        <Field label="Full name" required error={errors.name}><Input name="name" autoComplete="name" value={values.name ?? ""} onChange={(e) => set("name", e.target.value)} /></Field>
        <Field label="Email" required error={errors.email}><Input name="email" type="email" autoComplete="email" value={values.email ?? ""} onChange={(e) => set("email", e.target.value)} /></Field>
      </>
    ),
  },
  {
    id: "trip", title: "Your trip", description: "Tell us where and when.",
    validate: (v): Record<string, string> => (v.route ? {} : { route: "Choose a route" }),
    summary: (v) => [{ label: "Route", value: v.route ?? "" }, { label: "Travellers", value: v.travellers ?? "1" }],
    render: ({ values, errors, set }) => (
      <>
        <Field label="Route" required error={errors.route}>
          <Select name="route" value={values.route ?? ""} onValueChange={(value) => set("route", value)} placeholder="Choose a route">
            <SelectOption value="Lisbon to Porto" label="Lisbon to Porto" />
            <SelectOption value="Porto to Faro" label="Porto to Faro" />
          </Select>
        </Field>
        <Field label="Travellers" optional><Input name="travellers" inputMode="numeric" numeric value={values.travellers ?? "1"} onChange={(e) => set("travellers", e.target.value)} /></Field>
        <Checkbox label="Send the receipt to the email I already gave" checked={values.receipt === "same"} onCheckedChange={(c) => set("receipt", c === true ? "same" : "")} />
      </>
    ),
  },
];

const ok = () => new Promise<void>((resolve) => setTimeout(resolve, 600));
const common = {
  title: "Book a trip", steps, submitLabel: "Book trip", successTitle: "Trip booked",
  successDescription: "A confirmation is on its way to mara@example.com.",
} as const;
const filled = { name: "Mara Okafor", email: "mara@example.com", route: "Lisbon to Porto", travellers: "2" };

export const FirstStep: Story = { render: () => <MultiStepForm {...common} onSubmit={ok} /> };
export const Prefilled: Story = { render: () => <MultiStepForm {...common} initialValues={filled} onSubmit={ok} /> };
export const SubmitFailure: Story = {
  render: () => <MultiStepForm {...common} initialValues={filled} initialStep={2} initialStatus="failed" initialFailure="The 09:40 departure just sold out." onSubmit={() => Promise.reject(new Error("The 09:40 departure just sold out."))} />,
};
export const ReviewStep: Story = { render: () => <MultiStepForm {...common} initialValues={filled} initialStep={2} onSubmit={ok} /> };
export const SubmitSuccess: Story = { render: () => <MultiStepForm {...common} initialValues={filled} initialStatus="success" onSubmit={() => Promise.resolve()} /> };
export const Submitting: Story = { render: () => <MultiStepForm {...common} initialValues={filled} initialStep={2} initialStatus="submitting" onSubmit={() => new Promise<void>(() => {})} /> };
