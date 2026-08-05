"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import CTAButton from "@/components/shared/CTAButton";
import { contactFormSchema } from "@/lib/validations";
import type { ContactFormInput } from "@/lib/validations";
import { CONTACT_DETAILS } from "@/lib/constants";

export interface ContactDetailsProps {
  address: string;
  email: string;
  phone: string;
  googleMapsEmbed: string;
}

export interface ContactFormProps {
  /** Optional override for the contact card details. */
  contactDetails?: ContactDetailsProps;
}

type FieldErrors = Partial<Record<keyof ContactFormInput, string>>;

function getFirstError(errors: FieldErrors): string | null {
  const keys = ["name", "email", "subject", "message"] as const;
  for (const k of keys) {
    if (errors[k]) return errors[k]!;
  }
  return null;
}

/**
 * ContactForm renders a conference contact form + contact details + map.
 */
export default function ContactForm({
  contactDetails = CONTACT_DETAILS,
}: ContactFormProps) {
  const [values, setValues] = React.useState<ContactFormInput>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = React.useState<string>("");

  const validate = (nextValues: ContactFormInput): FieldErrors => {
    const parsed = contactFormSchema.safeParse(nextValues);
    if (parsed.success) return {};

    const fieldErrors: FieldErrors = {};
    for (const issue of parsed.error.issues) {
      const path = issue.path[0] as keyof ContactFormInput | undefined;
      if (!path) continue;
      fieldErrors[path] = issue.message;
    }
    return fieldErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage("");
    setErrors({});

    const fieldErrors = validate(values);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setStatus("error");
      setStatusMessage(getFirstError(fieldErrors) ?? "Please fix the errors.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data: unknown = await res.json();
      if (!res.ok) {
        const message =
          typeof data === "object" && data !== null && "message" in data
            ? String((data as { message: unknown }).message)
            : "Failed to send message.";
        setStatus("error");
        setStatusMessage(message);
        return;
      }

      setStatus("success");
      setValues({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setStatusMessage("Something went wrong while sending your message.");
    }
  };

  return (
    <section aria-label="Contact" className="bg-brand-background-alt">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-h2 font-bold text-brand-text-heading">
                Contact the Secretariat
              </h2>
              <p className="mt-3 text-body-lg text-brand-text-body leading-relaxed">
                Send us a message and we’ll get back to you. Required fields are
                validated before submission.
              </p>

              {status === "success" ? (
                <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-small text-emerald-900">
                  Message sent successfully. Thank you.
                </div>
              ) : status === "error" && statusMessage ? (
                <div
                  className="mt-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-small text-rose-900"
                  role="alert"
                >
                  {statusMessage}
                </div>
              ) : null}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-small font-semibold text-brand-text-heading">
                    Name
                  </label>
                  <Input
                    id="name"
                    value={values.name}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, name: e.target.value }))
                    }
                    disabled={status === "submitting"}
                    aria-invalid={!!errors.name}
                  />
                  {errors.name ? (
                    <p className="text-xs text-rose-600" role="alert">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-small font-semibold text-brand-text-heading">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={values.email}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    disabled={status === "submitting"}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email ? (
                    <p className="text-xs text-rose-600" role="alert">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-small font-semibold text-brand-text-heading">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    value={values.subject}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        subject: e.target.value,
                      }))
                    }
                    disabled={status === "submitting"}
                    aria-invalid={!!errors.subject}
                  />
                  {errors.subject ? (
                    <p className="text-xs text-rose-600" role="alert">
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-small font-semibold text-brand-text-heading">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    value={values.message}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    disabled={status === "submitting"}
                    aria-invalid={!!errors.message}
                    rows={6}
                  />
                  {errors.message ? (
                    <p className="text-xs text-rose-600" role="alert">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 items-start">
                  <CTAButton
                    type="submit"
                    className="w-full sm:w-auto"
                    aria-label="Send message"
                  >
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </CTAButton>
                  <p className="text-xs text-slate-500">
                    We’ll respond by email. (Placeholder integration: no real
                    email is sent in this v1.)
                  </p>
                </div>
              </form>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-h4 font-bold text-brand-text-heading">
                Secretariat Details
              </h2>
              <div className="mt-4 space-y-4 text-body text-brand-text-body">
                <div>
                  <p className="text-small font-semibold text-brand-primary">
                    Email
                  </p>
                  <p className="break-words">{contactDetails.email}</p>
                </div>
                <div>
                  <p className="text-small font-semibold text-brand-primary">
                    Phone
                  </p>
                  <p className="break-words">{contactDetails.phone}</p>
                </div>
                <div>
                  <p className="text-small font-semibold text-brand-primary">
                    Address
                  </p>
                  <p className="break-words">{contactDetails.address}</p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-slate-200 overflow-hidden">
                <div
                  className="w-full"
                  // googleMapsEmbed is an HTML snippet.
                  dangerouslySetInnerHTML={{
                    __html: contactDetails.googleMapsEmbed,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

