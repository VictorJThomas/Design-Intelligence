import { Button, cn } from "@di/ui";
import { Check, CircleAlert } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type FormValues = Record<string, string>;
export type FormErrors = Record<string, string>;

export interface StepApi {
  values: FormValues;
  errors: FormErrors;
  set: (name: string, value: string) => void;
}

export interface FormStep {
  id: string;
  title: string;
  description?: string;
  /** Controls for this step. Give each a `name` matching its key in values and errors. */
  render: (api: StepApi) => ReactNode;
  /** Return an error message per field name. An empty object means the step is valid. */
  validate: (values: FormValues) => FormErrors;
  /** What the review step shows for this step. */
  summary: (values: FormValues) => { label: string; value: string }[];
}

export interface MultiStepFormProps {
  title: string;
  steps: FormStep[];
  /** Prefill from what is already known, so nobody types the same thing twice. */
  initialValues?: FormValues;
  /** Reject (throw) with a readable message when the server refuses. Values are kept for a retry. */
  onSubmit: (values: FormValues) => Promise<void>;
  submitLabel?: string;
  /** Start on a given step (the review step is steps.length). For restoring a draft, and for showing states in isolation. */
  initialStep?: number;
  initialStatus?: Status;
  /** Message shown when initialStatus is failed. */
  initialFailure?: string;
  successTitle: string;
  successDescription?: string;
}

export type Status = "editing" | "submitting" | "failed" | "success";

/** Steps with named progress, validation per step, a review step with edit links, and clear submit outcomes. */
export function MultiStepForm({
  title, steps, initialValues = {}, onSubmit, submitLabel = "Submit", successTitle, successDescription,
  initialStep = 0, initialStatus = "editing", initialFailure = "",
}: MultiStepFormProps) {
  const reviewIndex = steps.length;
  const [index, setIndex] = useState(initialStep);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>(initialStatus);
  const [failure, setFailure] = useState(initialFailure);
  const [returnToReview, setReturnToReview] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  const succeeded = status === "success";

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus();
  }, [index, succeeded]);

  const step = steps[index];
  const set = (name: string, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!(name in current)) return current;
      const { [name]: _removed, ...rest } = current;
      return rest;
    });
  };

  const focusField = (name: string) => form.current?.querySelector<HTMLElement>(`[name="${CSS.escape(name)}"]`)?.focus();

  const next = () => {
    if (!step) return;
    const found = step.validate(values);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      // Wait a frame so aria-invalid and the summary are in the DOM before focus moves.
      requestAnimationFrame(() => focusField(firstError));
      return;
    }
    setIndex(returnToReview ? reviewIndex : index + 1);
    setReturnToReview(false);
  };

  const submit = async () => {
    setStatus("submitting");
    try {
      await onSubmit(values);
      setStatus("success");
    } catch (error) {
      setFailure(error instanceof Error ? error.message : "Something went wrong.");
      setStatus("failed");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="mx-auto flex max-w-xl flex-col gap-2 p-gutter">
        <Check aria-hidden className="size-8 text-status-success-text" />
        <h1 ref={heading} tabIndex={-1} className="text-heading text-primary focus:outline-transparent">{successTitle}</h1>
        {successDescription && <p className="text-body text-secondary">{successDescription}</p>}
      </div>
    );
  }

  const onReview = index === reviewIndex;
  const names = [...steps.map((s) => s.title), "Review"];
  const errorEntries = Object.entries(errors);
  const busy = status === "submitting";

  return (
    <form
      ref={form}
      noValidate
      aria-label={title}
      onSubmit={(event) => {
        event.preventDefault();
        if (onReview) void submit();
        else next();
      }}
      className="mx-auto flex w-full max-w-xl flex-col gap-gutter p-gutter"
    >
      <nav aria-label="Progress">
        <p className="text-label text-secondary">Step {index + 1} of {names.length}: {names[index]}</p>
        <ol className="mt-2 flex gap-1.5">
          {names.map((name, i) => (
            <li
              key={name}
              aria-current={i === index ? "step" : undefined}
              className={cn("h-1 flex-1 rounded-full", i <= index ? "bg-accent-interactive" : "bg-active")}
            >
              <span className="sr-only">{name}{i < index ? " (completed)" : i === index ? " (current)" : ""}</span>
            </li>
          ))}
        </ol>
      </nav>

      <div className="flex flex-col gap-1">
        <h1 ref={heading} tabIndex={-1} className="text-heading text-primary focus:outline-transparent">
          {onReview ? "Review your details" : step?.title}
        </h1>
        {!onReview && step?.description && <p className="text-body text-secondary">{step.description}</p>}
      </div>

      {errorEntries.length > 0 && (
        <div role="alert" className="rounded-card border border-status-danger bg-status-danger-subtle p-4">
          <p className="flex items-center gap-2 text-body font-medium text-status-danger-text">
            <CircleAlert aria-hidden className="size-4" />
            Fix {errorEntries.length === 1 ? "this problem" : `these ${errorEntries.length} problems`} to continue
          </p>
          <ul className="mt-2 list-disc ps-6 text-body">
            {errorEntries.map(([name, message]) => (
              <li key={name}>
                <a
                  href={`#${name}`}
                  className="focus-ring text-primary underline"
                  onClick={(event) => {
                    event.preventDefault();
                    focusField(name);
                  }}
                >
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {status === "failed" && (
        <div role="alert" className="rounded-card border border-status-danger bg-status-danger-subtle p-4 text-body text-status-danger-text">
          <p className="font-medium">We could not submit this</p>
          <p>{failure} Your answers are saved here, so you can try again.</p>
        </div>
      )}

      {onReview ? (
        <div className="flex flex-col gap-4">
          {steps.map((s, i) => (
            <section key={s.id} aria-labelledby={`review-${s.id}`} className="rounded-card border border-subtle bg-surface p-4">
              <div className="flex items-center justify-between gap-3">
                <h2 id={`review-${s.id}`} className="text-body font-medium text-primary">{s.title}</h2>
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label={`Edit ${s.title}`}
                  unavailableReason={busy ? "Submitting" : undefined}
                  onClick={() => { setIndex(i); setReturnToReview(true); }}
                >
                  Edit
                </Button>
              </div>
              <dl className="mt-2 grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-4 gap-y-1 text-body">
                {s.summary(values).map((row) => (
                  <div key={row.label} className="contents">
                    <dt className="text-secondary">{row.label}</dt>
                    <dd className="text-primary">{row.value || "Not provided"}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      ) : (
        step?.render({ values, errors, set })
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        {index > 0 ? (
          <Button onClick={() => { setIndex(index - 1); setErrors({}); setReturnToReview(false); }} unavailableReason={busy ? "Submitting" : undefined}>Back</Button>
        ) : <span />}
        {onReview ? (
          <Button type="submit" variant="primary" loading={busy}>{status === "failed" ? "Try again" : submitLabel}</Button>
        ) : (
          <Button type="submit" variant="primary">{returnToReview ? "Back to review" : "Continue"}</Button>
        )}
      </div>
    </form>
  );
}
