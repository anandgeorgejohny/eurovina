"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  FileSearch,
  Hash,
  Loader2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { assetPath } from "@/lib/site";
import { cn } from "@/lib/cn";

interface TimelineStep {
  title: string;
  date: string;
  status: "completed" | "current" | "pending";
  note: string;
}

interface StatusRecord {
  agreementNumber: string;
  clientName: string;
  destination: string;
  pathway: string;
  currentStatus: string;
  lastUpdated: string;
  steps: TimelineStep[];
  source: "google-sheets" | "demo";
}

export default function TrackStatusPage() {
  const [agreementNumber, setAgreementNumber] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [record, setRecord] = useState<StatusRecord | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setRecord(null);

    if (!agreementNumber.trim() || !dateOfBirth.trim()) {
      setError("Please enter both your Agreement Number and Date of Birth.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/track-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agreementNumber: agreementNumber.trim(),
          dateOfBirth: dateOfBirth.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to locate your application record.");
        return;
      }
      setRecord(data.record as StatusRecord);
    } catch {
      setError("Unable to check status right now. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      {/* Editorial Hero */}
      <section className="relative border-b border-soft-silver bg-white pt-28 pb-14 sm:pt-32 sm:pb-18">
        <div className="ev-container grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Client Portal
            </span>
            <h1 className="mt-4 max-w-2xl font-sans text-[clamp(2.2rem,4.4vw,3.6rem)] font-bold leading-[1.06] text-royal-navy">
              Track your application status.
            </h1>
            <p className="mt-4 max-w-xl text-[16.5px] leading-[1.7] text-slate-grey">
              Enter your Eurovian Agreement Number and Date of Birth to view
              your current milestone, dated progress timeline, and next advisory
              step.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-royal-navy">
              <ShieldCheck className="h-4 w-4 text-[#7A5B20]" />
              <span>Only non-sensitive status milestones are displayed.</span>
            </p>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-soft-silver bg-ivory shadow-[0_24px_60px_-32px_rgba(6,23,71,0.22)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath("/images/imported/client-documents-review.jpg")}
              alt="Advisor reviewing client application documents and timeline"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-navy/30 via-transparent to-transparent"
            />
          </div>
        </div>
      </section>

      {/* Lookup Form & Live Dated Status Flow Timeline */}
      <section className="bg-pearl py-16 sm:py-24">
        <div className="ev-container grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-12">
          {/* Lookup Card */}
          <div className="rounded-2xl border border-soft-silver bg-white p-6 shadow-[0_18px_48px_-28px_rgba(6,23,71,0.16)] sm:p-8">
            <h2 className="font-sans text-xl font-bold text-royal-navy">
              Look up your file
            </h2>
            <p className="mt-1.5 text-sm text-slate-grey">
              Use the exact Agreement Number issued on your onboarding confirmation.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div>
                <label
                  htmlFor="agreementNumber"
                  className="mb-2 block font-sans text-sm font-semibold text-royal-navy"
                >
                  Agreement Number <span className="text-red-700">*</span>
                </label>
                <div className="relative">
                  <Hash
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7A5B20]"
                  />
                  <input
                    id="agreementNumber"
                    type="text"
                    required
                    value={agreementNumber}
                    onChange={(e) => setAgreementNumber(e.target.value)}
                    placeholder="e.g. EV-2026-001"
                    className="min-h-[48px] w-full rounded-xl border border-soft-silver bg-white pr-4 pl-10 text-base text-charcoal-navy uppercase placeholder:normal-case placeholder:text-slate-grey/70 outline-none focus:border-champagne-gold"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="dateOfBirth"
                  className="mb-2 block font-sans text-sm font-semibold text-royal-navy"
                >
                  Date of Birth <span className="text-red-700">*</span>
                </label>
                <div className="relative">
                  <Calendar
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7A5B20]"
                  />
                  <input
                    id="dateOfBirth"
                    type="date"
                    required
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="min-h-[48px] w-full rounded-xl border border-soft-silver bg-white pr-4 pl-10 text-base text-charcoal-navy outline-none focus:border-champagne-gold"
                  />
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/80 px-4 py-3 text-sm text-red-900"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="ev-btn-primary min-h-[48px] w-full cursor-pointer disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Checking status…</span>
                  </>
                ) : (
                  <>
                    <FileSearch className="h-4 w-4" />
                    <span>Check Application Status</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 rounded-xl border border-soft-silver bg-ivory p-4 text-xs leading-relaxed text-slate-grey">
              <p className="font-semibold text-royal-navy">Previewing this tool?</p>
              <p className="mt-1">
                Try sample record{" "}
                <button
                  type="button"
                  onClick={() => {
                    setAgreementNumber("EV-2026-001");
                    setDateOfBirth("1995-05-15");
                  }}
                  className="cursor-pointer font-semibold text-[#7A5B20] underline underline-offset-2"
                >
                  EV-2026-001 / 1995-05-15
                </button>{" "}
                (when a live Google Sheet is connected, real client records load
                automatically).
              </p>
            </div>
          </div>

          {/* Results & Dated Timeline Panel */}
          <div className="rounded-2xl border border-soft-silver bg-white p-6 shadow-[0_18px_48px_-28px_rgba(6,23,71,0.16)] sm:p-8">
            {!record ? (
              <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-soft-silver bg-ivory text-[#7A5B20]">
                  <Clock className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-sans text-xl font-bold text-royal-navy">
                  Your live status timeline appears here
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-grey">
                  Enter your Agreement Number and Date of Birth on the left to
                  see each completed milestone, your active stage, and the date
                  of the latest update.
                </p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                {record.source === "demo" && (
                  <div className="mb-5 rounded-xl border border-amber-300/70 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-900">
                    Demo Preview Record — live records load automatically once
                    your Google Sheet CSV URL is configured.
                  </div>
                )}

                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-soft-silver pb-6">
                  <div>
                    <p className="font-mono text-xs font-semibold tracking-wider text-[#7A5B20] uppercase">
                      Agreement {record.agreementNumber}
                    </p>
                    <h2 className="mt-1 font-sans text-2xl font-bold text-royal-navy">
                      {record.clientName}
                    </h2>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-grey">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#7A5B20]" />
                        {record.destination}
                      </span>
                      <span>· {record.pathway}</span>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="inline-flex items-center gap-2 rounded-full border border-champagne-gold/60 bg-ivory px-3.5 py-1.5 text-xs font-bold text-royal-navy">
                      <span className="h-2 w-2 rounded-full bg-champagne-gold motion-safe:animate-pulse" />
                      {record.currentStatus}
                    </span>
                    {record.lastUpdated && (
                      <p className="mt-2 text-xs text-slate-grey">
                        Last updated: <strong>{record.lastUpdated}</strong>
                      </p>
                    )}
                  </div>
                </div>

                {/* Dated Status Flow Timeline */}
                <ol className="relative mt-8 space-y-6 pl-8 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-[2px] before:bg-soft-silver">
                  {record.steps.map((step, idx) => (
                    <li key={`${step.title}-${idx}`} className="relative">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute top-1 -left-8 flex h-6 w-6 items-center justify-center rounded-full border-2",
                          step.status === "completed" &&
                            "border-emerald-600 bg-emerald-600 text-white",
                          step.status === "current" &&
                            "border-champagne-gold bg-champagne-gold text-midnight-navy shadow-[0_0_0_5px_rgba(201,164,92,0.22)]",
                          step.status === "pending" &&
                            "border-soft-silver bg-white text-slate-grey"
                        )}
                      >
                        {step.status === "completed" ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          <span className="text-[10px] font-bold">{idx + 1}</span>
                        )}
                      </span>

                      <div
                        className={cn(
                          "rounded-xl border p-4",
                          step.status === "current"
                            ? "border-champagne-gold/60 bg-ivory/75"
                            : "border-soft-silver bg-white"
                        )}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-sans text-[15px] font-bold text-royal-navy">
                            {step.title}
                          </h3>
                          <span
                            className={cn(
                              "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                              step.status === "completed" &&
                                "bg-emerald-50 text-emerald-800",
                              step.status === "current" &&
                                "bg-[#D9B55C]/25 text-[#6E4F12]",
                              step.status === "pending" &&
                                "bg-pearl text-slate-grey"
                            )}
                          >
                            {step.status === "completed"
                              ? `Completed · ${step.date}`
                              : step.status === "current"
                                ? `In Progress · ${step.date}`
                                : step.date || "Pending"}
                          </span>
                        </div>
                        {step.note && (
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-grey">
                            {step.note}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-soft-silver pt-5 text-sm text-slate-grey">
                  <span>Questions about a milestone?</span>
                  <Link
                    href="/contact#consultation-form"
                    className="inline-flex items-center gap-1.5 font-semibold text-royal-navy hover:text-[#7A5B20]"
                  >
                    <span>Message the advisory desk</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
