"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const CONTACT_EMAIL = "jmckee@perspectivetester.com";

const FIELDS = [
  {
    name: "firstName",
    label: "First name",
    autoComplete: "given-name",
    hint: "Enter your first name.",
  },
  {
    name: "lastName",
    label: "Last name",
    autoComplete: "family-name",
    hint: "Enter your last name.",
  },
  {
    name: "email",
    label: "Work email",
    type: "email",
    wide: true,
    autoComplete: "email",
    hint: "Enter a work email address in the format name@company.com.",
  },
  {
    name: "organization",
    label: "Company",
    wide: true,
    autoComplete: "organization",
    hint: "Enter the name of your company.",
  },
];

// Validation, focus and announcements follow the contact page's form, and
// requests go through the same /api/contact route.
export function CybersecurityCallForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState("");
  const [failure, setFailure] = useState("");
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setFailure("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();

    const nextErrors: Record<string, string> = {};
    for (const field of FIELDS) {
      if (!value(field.name)) {
        nextErrors[field.name] = `${field.label} is required. ${field.hint}`;
      } else if (
        field.name === "email" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value("email"))
      ) {
        nextErrors.email =
          "Enter a valid work email address in the format name@company.com.";
      }
    }
    setErrors(nextErrors);
    const firstBad = FIELDS.find((field) => nextErrors[field.name]);
    if (firstBad) {
      form.querySelector<HTMLElement>(`#${firstBad.name}`)?.focus();
      return;
    }

    setLoading(true);
    setStatus("Sending your request, please wait.");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: value("firstName"),
          lastName: value("lastName"),
          email: value("email"),
          organization: value("organization"),
          service: "Cybersecurity page: call request",
          message: `Product sold to government: ${value("product") || "Not given"}`,
        }),
      });
      if (!response.ok) throw new Error("Failed to send request");
      setSubmitted(true);
    } catch {
      setFailure(
        `There was a problem sending your request. Please try again or email us directly at ${CONTACT_EMAIL}.`,
      );
    } finally {
      setStatus("");
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm sm:p-8">
      <p role="status" className="sr-only">
        {status}
      </p>
      {submitted ? (
        <div>
          <h3
            ref={successRef}
            tabIndex={-1}
            className="text-xl font-semibold text-foreground"
          >
            Request sent
          </h3>
          <p className="mt-2 text-base leading-relaxed text-muted-foreground">
            We reply within one business day.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-5"
        >
          <div aria-live="assertive" aria-atomic="true">
            {failure ? (
              <p className="mb-5 rounded-lg border border-destructive bg-card px-4 py-3 text-sm text-destructive">
                {failure}
              </p>
            ) : null}
          </div>
          <div className="-mt-5 grid gap-5 sm:grid-cols-2">
            {FIELDS.map((field) => (
              <div
                key={field.name}
                className={`flex flex-col gap-2 ${field.wide ? "sm:col-span-2" : ""}`}
              >
                <Label htmlFor={field.name}>{field.label}</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  type={field.type ?? "text"}
                  autoComplete={field.autoComplete}
                  required
                  aria-invalid={errors[field.name] ? true : undefined}
                  aria-describedby={
                    errors[field.name] ? `${field.name}-error` : undefined
                  }
                  readOnly={loading}
                  className="h-11"
                />
                {errors[field.name] ? (
                  <p
                    id={`${field.name}-error`}
                    className="text-destructive text-sm"
                  >
                    {errors[field.name]}
                  </p>
                ) : null}
              </div>
            ))}
            <div className="flex flex-col gap-2 sm:col-span-2">
              <Label htmlFor="product">
                Product you sell to government
                <span className="text-muted-foreground font-normal">
                  (optional)
                </span>
              </Label>
              <Input
                id="product"
                name="product"
                readOnly={loading}
                className="h-11"
              />
            </div>
          </div>
          <Button
            type="submit"
            size="lg"
            className="h-11 w-full aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
            aria-disabled={loading || undefined}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" aria-hidden="true" />
                Sending
              </>
            ) : (
              <>
                Request a call
                <ArrowRight aria-hidden="true" />
              </>
            )}
          </Button>
          <p className="text-sm text-muted-foreground">
            We reply within one business day.
          </p>
        </form>
      )}
    </div>
  );
}
