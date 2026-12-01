"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import type { Service } from "@/types/database";

interface EnquiryFormProps {
  services: Service[];
  initialService?: string;
}

interface FormState {
  full_name: string;
  phone: string;
  email: string;
  service_name: string;
  subject: string;
  message: string;
  website: string; // Honeypot field
}

export function EnquiryForm({ services, initialService }: EnquiryFormProps) {
  const matchedService = services.find(
    (s) =>
      initialService &&
      (s.title.toLowerCase() === initialService.toLowerCase() ||
        s.slug.toLowerCase() === initialService.toLowerCase())
  );

  const [form, setForm] = useState<FormState>({
    full_name: "",
    phone: "",
    email: "",
    service_name: matchedService?.title || initialService || "",
    subject: matchedService ? `Enquiry regarding ${matchedService.title}` : "",
    message: "",
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState<string>("");

  function validateClient(): boolean {
    const errors: Record<string, string> = {};
    if (form.full_name.trim().length < 2) {
      errors.full_name = "Please enter your full name.";
    }
    if (!/^[+]?[\d\s\-()]{7,20}$/.test(form.phone.trim())) {
      errors.phone = "Please enter a valid mobile or telephone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 2) {
      errors.subject = "Please enter a brief subject.";
    }
    if (form.message.trim().length < 10) {
      errors.message = "Please provide at least 10 characters in your message.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerMessage("");

    if (!validateClient()) return;

    setStatus("submitting");

    const selectedServiceObj = services.find(
      (s) => s.title === form.service_name
    );
    const isUuid =
      selectedServiceObj &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        selectedServiceObj.id
      );

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: form.full_name,
          phone: form.phone,
          email: form.email,
          service_id: isUuid ? selectedServiceObj.id : null,
          service_name: form.service_name || null,
          subject: form.subject,
          message: form.message,
          website: form.website,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setServerMessage(
          data.error || "Unable to submit your enquiry. Please try again."
        );
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ||
          "Thank you. Your confidential enquiry has been received by our advisory desk."
      );
      setForm({
        full_name: "",
        phone: "",
        email: "",
        service_name: "",
        subject: "",
        message: "",
        website: "",
      });
      setFieldErrors({});
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error occurred. Please check your connection and try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="border border-gold/50 bg-stone p-8 text-center sm:p-12"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-6 font-serif text-3xl font-semibold text-navy">
          Enquiry Received
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-navy/75">
          {serverMessage}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 inline-flex items-center gap-2 border border-navy bg-navy px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-gold hover:bg-gold hover:text-navy"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-red-300 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <p>{serverMessage}</p>
        </div>
      )}

      {/* Honeypot field hidden from human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="full_name"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy"
          >
            Full Name <span className="text-gold-dark">*</span>
          </label>
          <input
            id="full_name"
            name="full_name"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Alexander Vance"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            className="mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-sm text-navy placeholder:text-muted/70 transition-colors focus:border-gold"
          />
          {fieldErrors.full_name && (
            <p className="mt-1.5 text-xs text-red-600">{fieldErrors.full_name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy"
          >
            Mobile Number <span className="text-gold-dark">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="e.g. +91 98765 43210"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-sm text-navy placeholder:text-muted/70 transition-colors focus:border-gold"
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-xs text-red-600">{fieldErrors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy"
          >
            Email Address <span className="text-gold-dark">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-sm text-navy placeholder:text-muted/70 transition-colors focus:border-gold"
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-red-600">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="service_name"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy"
          >
            Service Interested In
          </label>
          <select
            id="service_name"
            name="service_name"
            value={form.service_name}
            onChange={(e) => setForm({ ...form, service_name: e.target.value })}
            className="mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-sm text-navy transition-colors focus:border-gold"
          >
            <option value="">General Corporate Enquiry</option>
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy"
        >
          Subject <span className="text-gold-dark">*</span>
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          placeholder="Brief summary of your enquiry"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-sm text-navy placeholder:text-muted/70 transition-colors focus:border-gold"
        />
        {fieldErrors.subject && (
          <p className="mt-1.5 text-xs text-red-600">{fieldErrors.subject}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy"
        >
          Message <span className="text-gold-dark">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Please share relevant context, objectives, and preferred timeline..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-sm text-navy placeholder:text-muted/70 transition-colors focus:border-gold"
        />
        {fieldErrors.message && (
          <p className="mt-1.5 text-xs text-red-600">{fieldErrors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2.5 bg-navy px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold hover:text-navy disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Enquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Confidential Enquiry
          </>
        )}
      </button>
    </form>
  );
}
