"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

interface ContactFormProps {
  solutionTitles: string[];
}

export function ContactForm({ solutionTitles }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [referenceId, setReferenceId] = useState<string>("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      company: String(formData.get("company") || ""),
      service: String(formData.get("service") || ""),
      message: String(formData.get("message") || ""),
      website: String(formData.get("website") || ""), // honeypot
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(
          data?.error || "Please check your details and try again."
        );
        return;
      }

      setReferenceId(data?.referenceId || "");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again in a moment.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-card border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h3 className="mt-4 text-xl font-bold text-brand-primary">
          Inquiry Received
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
          Thank you for reaching out to CLAAPS Technology &amp; Services. Our team
          will review your message and respond promptly.
        </p>
        {referenceId ? (
          <p className="mt-3 text-xs font-semibold text-ink-muted">
            Reference ID: <span className="font-mono text-brand-primary">{referenceId}</span>
          </p>
        ) : null}
        <Button
          type="button"
          variant="secondary"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  const fieldClasses =
    "w-full rounded-control border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/15";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot field for basic bot protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="name" className="block text-sm font-semibold text-brand-primary">
            Full Name <span className="text-brand-accent">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className={fieldClasses}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-sm font-semibold text-brand-primary">
            Work Email <span className="text-brand-accent">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className={fieldClasses}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="company" className="block text-sm font-semibold text-brand-primary">
            Company / Organization
          </label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="Company name"
            className={fieldClasses}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="service" className="block text-sm font-semibold text-brand-primary">
            Area of Interest
          </label>
          <select id="service" name="service" defaultValue="" className={fieldClasses}>
            <option value="">Select a solution (optional)</option>
            {solutionTitles.map((title) => (
              <option key={title} value={title}>
                {title}
              </option>
            ))}
            <option value="Custom Project / Advisory">Custom Project / Advisory</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="message" className="block text-sm font-semibold text-brand-primary">
          Project Details <span className="text-brand-accent">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about the workflow, goal, or challenge you want to solve..."
          className={fieldClasses}
        />
      </div>

      {status === "error" && errorMessage ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-control border border-brand-accent/30 bg-brand-accent-soft px-4 py-3 text-sm text-brand-accent-dark"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          Validated securely via Zod on our server route. No third-party tracking. Do not enter API keys, passwords, or card numbers.
        </p>
        <Button type="submit" variant="accent" size="lg" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
