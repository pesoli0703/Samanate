"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Loader2,
  RotateCcw,
} from "lucide-react";
import {
  ALL_SERVICE_NAMES,
  COMPANY,
  SERVICE_CATEGORIES,
  getWhatsAppUrl,
} from "@/lib/company";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  projectLocation: string;
  projectBudget: string;
  projectDescription: string;
}

const INITIAL_STATE: FormState = {
  fullName: "",
  email: "",
  phone: "",
  serviceRequired: "",
  projectLocation: "",
  projectBudget: "",
  projectDescription: "",
};

function matchInitialService(param: string | null): string {
  if (!param) return "";
  const lower = param.trim().toLowerCase();
  const exact = ALL_SERVICE_NAMES.find((s) => s.toLowerCase() === lower);
  if (exact) return exact;

  const partial = ALL_SERVICE_NAMES.find(
    (s) => s.toLowerCase().includes(lower) || lower.includes(s.toLowerCase())
  );
  if (partial) return partial;

  if (lower.includes("water") || lower.includes("sewage")) {
    return "Water and Sewage Infrastructure";
  }
  if (lower.includes("interior")) return "Interior Design";
  if (lower.includes("commercial")) return "Commercial Developments";
  if (lower.includes("residential")) return "Residential Developments";
  if (lower.includes("architectural")) return "Architectural Design";
  if (lower.includes("civil")) return "Civil Engineering Projects";
  return "";
}

export function EnquiryForm() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");

  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    createdAt: string;
    fullName: string;
    serviceRequired: string;
  } | null>(null);

  useEffect(() => {
    const matched = matchInitialService(serviceParam);
    if (matched) {
      setForm((prev) => ({
        ...prev,
        serviceRequired: prev.serviceRequired || matched,
      }));
    }
  }, [serviceParam]);

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Please enter a valid telephone number.";
    }
    if (!form.serviceRequired) {
      nextErrors.serviceRequired = "Please select a service category.";
    }
    if (form.projectLocation.trim().length < 2) {
      nextErrors.projectLocation = "Please specify the project location.";
    }
    if (form.projectDescription.trim().length < 10) {
      nextErrors.projectDescription =
        "Please provide a brief description of your project (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function buildWhatsAppDraft(): string {
    if (!form.fullName && !form.serviceRequired && !form.projectDescription) {
      return COMPANY.whatsappDefaultMessage;
    }
    const lines = [
      `Hello ${COMPANY.name}, I would like to make a project enquiry:`,
      form.fullName ? `Name: ${form.fullName}` : "",
      form.phone ? `Phone: ${form.phone}` : "",
      form.email ? `Email: ${form.email}` : "",
      form.serviceRequired ? `Service: ${form.serviceRequired}` : "",
      form.projectLocation ? `Location: ${form.projectLocation}` : "",
      form.projectBudget ? `Budget: ${form.projectBudget}` : "",
      form.projectDescription ? `Project Scope: ${form.projectDescription}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);

    if (!validate()) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          sourcePage: pathname || "/",
        }),
      });

      const payload = await response.json();

      if (!response.ok || !payload.ok) {
        if (payload.errors && typeof payload.errors === "object") {
          setErrors(payload.errors);
        }
        setServerError(
          payload.message ||
            "Unable to submit your enquiry right now. Please try WhatsApp or call 0802 752 8211."
        );
        return;
      }

      setReceipt({
        referenceId: payload.referenceId,
        createdAt: payload.createdAt,
        fullName: form.fullName.trim(),
        serviceRequired: form.serviceRequired,
      });
      setForm(INITIAL_STATE);
      setErrors({});
    } catch {
      setServerError(
        "Network error while sending your enquiry. Please check your connection or contact us directly via WhatsApp or phone."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (receipt) {
    return (
      <div
        className="bg-white border border-slate-200 p-7 sm:p-10 shadow-sm space-y-6"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-700 font-bold">
              Enquiry Logged Successfully
            </span>
            <h3 className="font-heading font-extrabold text-2xl text-navy mt-1">
              Thank You, {receipt.fullName}
            </h3>
            <p className="text-sm text-charcoal/80 mt-2 leading-relaxed">
              Your project enquiry for{" "}
              <strong className="text-navy">{receipt.serviceRequired}</strong>{" "}
              has been recorded with {COMPANY.name}. Our engineering and
              consultancy team will review your brief and follow up promptly.
            </p>
          </div>
        </div>

        <div className="bg-concrete border border-slate-200 p-4 text-xs font-mono space-y-1.5 text-charcoal">
          <div>
            <span className="text-slate-500">REFERENCE ID: </span>
            <span className="font-bold text-navy">
              {receipt.referenceId.slice(0, 8).toUpperCase()}
            </span>
          </div>
          <div>
            <span className="text-slate-500">OFFICE LINE: </span>
            <a
              href={COMPANY.phoneHref}
              className="font-bold text-navy hover:text-gold-hover underline"
            >
              {COMPANY.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href={getWhatsAppUrl(
              `Hello SAMANATE CONSTRUCTION LIMITED. I just submitted project enquiry reference ${receipt.referenceId
                .slice(0, 8)
                .toUpperCase()} for ${receipt.serviceRequired}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-xs uppercase tracking-wider px-5 py-3.5 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Follow Up on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setReceipt(null)}
            className="inline-flex items-center justify-center gap-2 border border-slate-300 hover:border-navy text-navy font-heading font-bold text-xs uppercase tracking-wider px-5 py-3.5 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Submit Another Enquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 p-6 sm:p-9 shadow-sm space-y-5"
    >
      <div className="border-b border-slate-100 pb-4">
        <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-navy">
          Project Consultation &amp; Enquiry Form
        </h3>
        <p className="text-xs sm:text-sm text-charcoal/70 mt-1">
          Share your scope and location below. Fields marked with * are
          required.
        </p>
      </div>

      {serverError && (
        <div
          className="bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-sm text-red-900"
          role="alert"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div className="space-y-2">
            <p className="font-medium">{serverError}</p>
            <a
              href={getWhatsAppUrl(buildWhatsAppDraft())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 hover:underline"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Send this enquiry via WhatsApp instead</span>
            </a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-heading font-bold uppercase tracking-wider text-navy mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => {
              setForm({ ...form, fullName: e.target.value });
              if (errors.fullName) setErrors({ ...errors, fullName: undefined });
            }}
            placeholder="e.g. Engr. Babatunde Adeyemi"
            aria-invalid={Boolean(errors.fullName)}
            className={`w-full px-3.5 py-2.5 text-sm border bg-concrete/35 focus:bg-white focus:outline-none transition-colors ${
              errors.fullName
                ? "border-red-500 focus:border-red-600"
                : "border-slate-300 focus:border-navy"
            }`}
          />
          {errors.fullName && (
            <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-heading font-bold uppercase tracking-wider text-navy mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            className={`w-full px-3.5 py-2.5 text-sm border bg-concrete/35 focus:bg-white focus:outline-none transition-colors ${
              errors.email
                ? "border-red-500 focus:border-red-600"
                : "border-slate-300 focus:border-navy"
            }`}
          />
          {errors.email && (
            <p className="text-xs text-red-600 mt-1">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-heading font-bold uppercase tracking-wider text-navy mb-1.5"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => {
              setForm({ ...form, phone: e.target.value });
              if (errors.phone) setErrors({ ...errors, phone: undefined });
            }}
            placeholder="e.g. 0802 000 0000"
            aria-invalid={Boolean(errors.phone)}
            className={`w-full px-3.5 py-2.5 text-sm border bg-concrete/35 focus:bg-white focus:outline-none transition-colors ${
              errors.phone
                ? "border-red-500 focus:border-red-600"
                : "border-slate-300 focus:border-navy"
            }`}
          />
          {errors.phone && (
            <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
          )}
        </div>

        {/* Service Required */}
        <div>
          <label
            htmlFor="serviceRequired"
            className="block text-xs font-heading font-bold uppercase tracking-wider text-navy mb-1.5"
          >
            Service Required *
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            required
            value={form.serviceRequired}
            onChange={(e) => {
              setForm({ ...form, serviceRequired: e.target.value });
              if (errors.serviceRequired) {
                setErrors({ ...errors, serviceRequired: undefined });
              }
            }}
            aria-invalid={Boolean(errors.serviceRequired)}
            className={`w-full px-3.5 py-2.5 text-sm border bg-concrete/35 focus:bg-white focus:outline-none transition-colors ${
              errors.serviceRequired
                ? "border-red-500 focus:border-red-600"
                : "border-slate-300 focus:border-navy"
            }`}
          >
            <option value="">Select a service...</option>
            {SERVICE_CATEGORIES.map((category) => (
              <optgroup
                key={category.id}
                label={`${category.code}. ${category.title}`}
              >
                {category.services.map((service) => (
                  <option key={service.name} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {errors.serviceRequired && (
            <p className="text-xs text-red-600 mt-1">
              {errors.serviceRequired}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Project Location */}
        <div>
          <label
            htmlFor="projectLocation"
            className="block text-xs font-heading font-bold uppercase tracking-wider text-navy mb-1.5"
          >
            Project Location *
          </label>
          <input
            id="projectLocation"
            name="projectLocation"
            type="text"
            required
            value={form.projectLocation}
            onChange={(e) => {
              setForm({ ...form, projectLocation: e.target.value });
              if (errors.projectLocation) {
                setErrors({ ...errors, projectLocation: undefined });
              }
            }}
            placeholder="e.g. Magodo Phase 1, Lagos"
            aria-invalid={Boolean(errors.projectLocation)}
            className={`w-full px-3.5 py-2.5 text-sm border bg-concrete/35 focus:bg-white focus:outline-none transition-colors ${
              errors.projectLocation
                ? "border-red-500 focus:border-red-600"
                : "border-slate-300 focus:border-navy"
            }`}
          />
          {errors.projectLocation && (
            <p className="text-xs text-red-600 mt-1">
              {errors.projectLocation}
            </p>
          )}
        </div>

        {/* Project Budget (Optional) */}
        <div>
          <label
            htmlFor="projectBudget"
            className="block text-xs font-heading font-bold uppercase tracking-wider text-navy mb-1.5"
          >
            Project Budget{" "}
            <span className="font-normal text-slate-500 normal-case">
              (Optional)
            </span>
          </label>
          <input
            id="projectBudget"
            name="projectBudget"
            type="text"
            value={form.projectBudget}
            onChange={(e) =>
              setForm({ ...form, projectBudget: e.target.value })
            }
            placeholder="Estimated budget or stage"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-concrete/35 focus:bg-white focus:border-navy focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Project Description */}
      <div>
        <label
          htmlFor="projectDescription"
          className="block text-xs font-heading font-bold uppercase tracking-wider text-navy mb-1.5"
        >
          Project Description *
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          rows={4}
          required
          value={form.projectDescription}
          onChange={(e) => {
            setForm({ ...form, projectDescription: e.target.value });
            if (errors.projectDescription) {
              setErrors({ ...errors, projectDescription: undefined });
            }
          }}
          placeholder="Describe your building, civil engineering, water infrastructure, or consultancy requirements..."
          aria-invalid={Boolean(errors.projectDescription)}
          className={`w-full px-3.5 py-2.5 text-sm border bg-concrete/35 focus:bg-white focus:outline-none transition-colors resize-y ${
            errors.projectDescription
              ? "border-red-500 focus:border-red-600"
              : "border-slate-300 focus:border-navy"
          }`}
        />
        {errors.projectDescription && (
          <p className="text-xs text-red-600 mt-1">
            {errors.projectDescription}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-hover disabled:opacity-65 text-navy font-heading font-extrabold text-xs uppercase tracking-wider px-6 py-4 transition-colors cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Send Project Enquiry</span>
            </>
          )}
        </button>

        <a
          href={getWhatsAppUrl(buildWhatsAppDraft())}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-navy/25 hover:border-emerald-600 hover:bg-emerald-50 text-navy font-heading font-bold text-xs uppercase tracking-wider px-5 py-4 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-emerald-600" />
          <span>WhatsApp Enquiry</span>
        </a>
      </div>
    </form>
  );
}
