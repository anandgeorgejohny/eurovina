"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, ChevronDown } from "lucide-react";
import {
  consultationSchema,
  ENQUIRY_DESTINATIONS,
  ENQUIRY_SERVICES,
} from "@/lib/validation";
import { cn } from "@/lib/cn";

interface ConsultationFormProps {
  defaultService?: (typeof ENQUIRY_SERVICES)[number];
  defaultDestination?: (typeof ENQUIRY_DESTINATIONS)[number];
  defaultMessage?: string;
  compact?: boolean;
}

interface FieldErrors {
  [key: string]: string | undefined;
}

function ConsultationFormInner({
  defaultService = "Unskilled Work Permits (Employer Tie-Ups)",
  defaultDestination = "Advise me on options",
  defaultMessage = "",
  compact = false,
}: ConsultationFormProps) {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");
  const destinationParam = searchParams.get("destination");
  const roleParam = searchParams.get("role");
  const nameParam = searchParams.get("name");
  const contactParam = searchParams.get("contact");

  const [fullName, setFullName] = useState(() => nameParam?.trim() || "");
  const [email, setEmail] = useState(() =>
    contactParam && contactParam.includes("@") ? contactParam.trim() : ""
  );
  const [phone, setPhone] = useState(() =>
    contactParam && !contactParam.includes("@") ? contactParam.trim() : ""
  );
  const [service, setService] = useState<string>(() =>
    serviceParam && (ENQUIRY_SERVICES as readonly string[]).includes(serviceParam)
      ? serviceParam
      : defaultService
  );
  const [destination, setDestination] = useState<string>(() =>
    destinationParam &&
    (ENQUIRY_DESTINATIONS as readonly string[]).includes(destinationParam)
      ? destinationParam
      : defaultDestination
  );
  const [currentResidence, setCurrentResidence] = useState("United Arab Emirates");
  const [message, setMessage] = useState(() =>
    defaultMessage
      ? defaultMessage
      : roleParam && roleParam.trim().length > 0
        ? `I am enquiring about the ${roleParam.trim()} pathway and would like an eligibility and timeline assessment.`
        : ""
  );

  useEffect(() => {
    if (nameParam && nameParam.trim().length > 0) {
      setFullName(nameParam.trim());
    }
    if (contactParam && contactParam.trim().length > 0) {
      if (contactParam.includes("@")) {
        setEmail(contactParam.trim());
      } else {
        setPhone(contactParam.trim());
      }
    }
    if (
      serviceParam &&
      (ENQUIRY_SERVICES as readonly string[]).includes(serviceParam)
    ) {
      setService(serviceParam);
    }
    if (
      destinationParam &&
      (ENQUIRY_DESTINATIONS as readonly string[]).includes(destinationParam)
    ) {
      setDestination(destinationParam);
    }
    if (roleParam && roleParam.trim().length > 0) {
      setMessage(
        `I am enquiring about the ${roleParam.trim()} pathway and would like an eligibility and timeline assessment.`
      );
    }
  }, [nameParam, contactParam, serviceParam, destinationParam, roleParam]);
  const [consent, setConsent] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState(""); // honeypot

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [responseMessage, setResponseMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResponseMessage("");
    setFieldErrors({});

    const payload = {
      fullName,
      email,
      phone,
      service,
      destination,
      currentResidence,
      message,
      consent,
      companyWebsite,
    };

    // Instant client-side validation avoids noisy 400 network requests
    const clientCheck = consultationSchema.safeParse(payload);
    if (!clientCheck.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of clientCheck.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      setResponseMessage("Please review the highlighted fields and try again.");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setResponseMessage(
          data.error || "Please review the highlighted fields and try again."
        );
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId || "");
      setResponseMessage(
        data.message ||
          "Thank you. Your consultation request has been received by our advisory desk."
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setConsent(false);
    } catch {
      setStatus("error");
      setResponseMessage(
        "Unable to submit your request right now. Please check your connection and try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="border border-champagne-gold/40 bg-ivory p-8 sm:p-10">
        <CheckCircle2
          className="h-9 w-9 text-champagne-gold"
          strokeWidth={1.5}
        />
        <h3 className="mt-5 font-sans text-2xl font-semibold text-royal-navy">
          Enquiry received
        </h3>
        <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-charcoal-navy/85">
          {responseMessage}
        </p>
        {referenceId && (
          <p className="mt-4 inline-block border border-soft-silver bg-white px-3.5 py-1.5 font-mono text-xs tracking-wider text-royal-navy">
            Reference: {referenceId}
          </p>
        )}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="border-b border-royal-navy pb-1 font-sans text-sm font-medium text-royal-navy transition-colors hover:border-champagne-gold hover:text-champagne-gold"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputClass = (name: string) =>
    cn(
      "min-h-[48px] w-full border bg-white px-4 py-3 text-base text-charcoal-navy placeholder:text-slate-grey/70 transition-colors focus:border-champagne-gold focus:outline-none",
      fieldErrors[name] ? "border-red-400" : "border-soft-silver"
    );

  return (
    <form
      data-enquiry-form
      onSubmit={handleSubmit}
      noValidate
      className={cn("space-y-5", compact ? "" : "sm:space-y-6")}
    >
      {/* Anti-spam honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="companyWebsite">Company website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      {status === "error" && responseMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-red-200 bg-red-50/70 px-4 py-3 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>{responseMessage}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block font-sans text-sm font-semibold text-royal-navy"
          >
            Full name <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClass("fullName")}
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-sm text-red-700">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block font-sans text-sm font-semibold text-royal-navy"
          >
            Email address <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass("email")}
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-sm text-red-700">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="phone"
            className="mb-2 block font-sans text-sm font-semibold text-royal-navy"
          >
            Phone / WhatsApp <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+971 XX XXX XXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass("phone")}
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-sm text-red-700">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="currentResidence"
            className="mb-2 block font-sans text-sm font-semibold text-royal-navy"
          >
            Current residence
          </label>
          <input
            id="currentResidence"
            name="currentResidence"
            type="text"
            placeholder="United Arab Emirates"
            value={currentResidence}
            onChange={(e) => setCurrentResidence(e.target.value)}
            className={inputClass("currentResidence")}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="service"
            className="mb-2 block font-sans text-sm font-semibold text-royal-navy"
          >
            Service of interest <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <select
              id="service"
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={cn(inputClass("service"), "appearance-none pr-10")}
            >
              {ENQUIRY_SERVICES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-grey"
              strokeWidth={1.6}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="destination"
            className="mb-2 block font-sans text-sm font-semibold text-royal-navy"
          >
            Preferred destination <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <select
              id="destination"
              name="destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className={cn(inputClass("destination"), "appearance-none pr-10")}
            >
              {ENQUIRY_DESTINATIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-grey"
              strokeWidth={1.6}
            />
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block font-sans text-sm font-semibold text-royal-navy"
        >
          Brief overview <span className="text-red-700" aria-hidden="true">*</span>
        </label>
        <p className="mb-2.5 text-sm leading-relaxed text-slate-grey">
          Please do not send passport scans, identity documents, or sensitive
          financial records through this initial form. If a secure document
          review is needed, an advisor will explain the next step.
        </p>
        <textarea
          id="message"
          name="message"
          rows={compact ? 3 : 4}
          required
          placeholder="Outline your profession, intended travel or relocation timeline, and any questions you would like covered."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={cn(inputClass("message"), "resize-y")}
        />
        {fieldErrors.message && (
          <p className="mt-1.5 text-sm text-red-700">{fieldErrors.message}</p>
        )}
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-charcoal-navy/85">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-royal-navy"
          />
          <span>
            I confirm that I have read the{" "}
            <Link
              href="/privacy-policy"
              className="text-royal-navy underline decoration-champagne-gold/70 underline-offset-2 hover:text-champagne-gold"
            >
              Privacy Policy
            </Link>{" "}
            and understand that Eurovian Migration is a private consultancy. Do
            not submit sensitive identity documents through this initial form.
          </span>
        </label>
        {fieldErrors.consent && (
          <p className="mt-1.5 text-sm text-red-700">{fieldErrors.consent}</p>
        )}
      </div>

      <div className="space-y-2.5 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="ev-btn-primary min-h-[48px] w-full sm:w-auto disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending enquiry…</span>
            </>
          ) : (
            <>
              <span>Request Consultation</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </>
          )}
        </button>
        <p className="text-sm text-slate-grey">
          Our advisory desk reviews enquiries in writing and outlines the scope
          and next steps before any engagement.
        </p>
      </div>
    </form>
  );
}

export function ConsultationForm(props: ConsultationFormProps) {
  return (
    <Suspense
      fallback={
        <div className="border border-soft-silver bg-ivory/60 p-6 text-sm text-slate-grey">
          Loading consultation form…
        </div>
      }
    >
      <ConsultationFormInner {...props} />
    </Suspense>
  );
}
