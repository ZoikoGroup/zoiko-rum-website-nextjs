"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Check } from "lucide-react";

export default function SafeSubmissionDemo() {
  const [confirmedVulnerability, setConfirmedVulnerability] = useState(false);
  const [affectedAsset, setAffectedAsset] = useState("");
  const [environmentVersion, setEnvironmentVersion] = useState("");
  const [observedBehavior, setObservedBehavior] = useState("");
  const [reproductionSteps, setReproductionSteps] = useState("");
  const [impact, setImpact] = useState("");
  const [evidenceReference, setEvidenceReference] = useState("");

  return (
    <section
      id="submit"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                SAFE SUBMISSION · DEMO
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Calm, structured, <br />
              <span className="text-[#0E5A44]">one task at a time.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            Interactive prototype — nothing is sent. The live channel comes only from ZoikoRum&apos;s approved security source.
          </p>
        </div>

        {/* Form and Side Cards Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Prototype Box */}
          <div className="lg:col-span-8 bg-white rounded-[28px] border border-black/10 p-6 sm:p-8 shadow-[0_4px_12px_#0000001A] flex flex-col gap-6">
            
            {/* Form Top Title Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-black/10">
              <h3 className="text-sm sm:text-base font-bold text-[#111827]">
                Report a potential vulnerability
              </h3>
              <span className="font-mono text-[10px] font-semibold px-3 py-1 rounded-full bg-[#E1EDE8] text-[#0E5A44] border border-black/5">
                Policy v[n] · scope current
              </span>
            </div>

            {/* Checkbox Callout Box */}
            <div className="bg-[#E8F2EE] rounded-2xl p-4 border border-[#0E5A44]/20 flex items-start gap-3">
              <input
                type="checkbox"
                id="vulnerability-confirm"
                checked={confirmedVulnerability}
                onChange={(e) => setConfirmedVulnerability(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded-md border-gray-300 text-[#0E5A44] focus:ring-[#0E5A44] cursor-pointer shrink-0"
              />
              <label
                htmlFor="vulnerability-confirm"
                className="text-xs text-[#111827] leading-relaxed cursor-pointer font-medium"
              >
                This is a potential platform security vulnerability — not an account problem, privacy request, payment issue, marketplace concern or outage.{" "}
                <Link
                  href="#right-route"
                  className="text-[#0E5A44] font-bold underline hover:text-[#0A4634]"
                >
                  Check the route
                </Link>
              </label>
            </div>

            {/* Warning Callout Box */}
            <div className="bg-[#FAF3E8] rounded-2xl p-4 border border-[#855B14]/20 flex items-start gap-3 text-xs text-[#855B14]">
              <AlertTriangle className="w-4 h-4 shrink-0 text-[#855B14] mt-0.5" />
              <p className="leading-relaxed font-normal">
                <strong className="font-bold">Before you write anything:</strong> don&apos;t include passwords, authentication secrets, private keys, full payment credentials or unnecessary customer data. Redact screenshots and logs.
              </p>
            </div>

            {/* Form Fields Grid */}
            <div className="flex flex-col gap-5">
              
              {/* Row 1: Asset + Environment */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-[#111827]">
                    Affected asset / feature
                  </label>
                  <select
                    value={affectedAsset}
                    onChange={(e) => setAffectedAsset(e.target.value)}
                    className="w-full border border-black/15 rounded-xl px-3.5 py-2.5 text-xs text-[#111827] focus:outline-hidden focus:border-[#0E5A44] transition-colors"
                  >
                    <option value="">Select...</option>
                    <option value="web-app">ZoikoRum Web Platform</option>
                    <option value="api">API Endpoint Gateway</option>
                    <option value="auth">Authentication Service</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-[#111827] flex items-center justify-between">
                    <span>Environment / version</span>
                    <span className="text-[10px] font-mono text-[#6B7280] font-normal">optional</span>
                  </label>
                  <input
                    type="text"
                    value={environmentVersion}
                    onChange={(e) => setEnvironmentVersion(e.target.value)}
                    placeholder="e.g. Production v2.4"
                    className="w-full border border-black/15 rounded-xl px-3.5 py-2.5 text-xs text-[#111827] focus:outline-hidden focus:border-[#0E5A44] transition-colors"
                  />
                </div>
              </div>

              {/* Row 2: Observed Behavior */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827]">
                  Observed behavior
                </label>
                <textarea
                  rows={3}
                  value={observedBehavior}
                  onChange={(e) => setObservedBehavior(e.target.value)}
                  placeholder="Concise factual description of what was observed..."
                  className="w-full border border-black/15 rounded-xl p-3.5 text-xs text-[#111827] focus:outline-hidden focus:border-[#0E5A44] transition-colors resize-none"
                />
              </div>

              {/* Row 3: Safe Reproduction Steps */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827]">
                  Safe reproduction steps
                </label>
                <textarea
                  rows={3}
                  value={reproductionSteps}
                  onChange={(e) => setReproductionSteps(e.target.value)}
                  placeholder="1. Step one... 2. Step two... (Secrets redacted)"
                  className="w-full border border-black/15 rounded-xl p-3.5 text-xs text-[#111827] focus:outline-hidden focus:border-[#0E5A44] transition-colors resize-none"
                />
              </div>

              {/* Row 4: Impact + Evidence Reference */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-[#111827]">
                    Impact (plain terms)
                  </label>
                  <input
                    type="text"
                    value={impact}
                    onChange={(e) => setImpact(e.target.value)}
                    placeholder="Observed or estimated impact in plain terms"
                    className="w-full border border-black/15 rounded-xl px-3.5 py-2.5 text-xs text-[#111827] focus:outline-hidden focus:border-[#0E5A44] transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-[#111827] flex items-center justify-between">
                    <span>Evidence reference</span>
                    <span className="text-[10px] font-mono text-[#6B7280] font-normal">optional</span>
                  </label>
                  <input
                    type="text"
                    value={evidenceReference}
                    onChange={(e) => setEvidenceReference(e.target.value)}
                    placeholder="Link to evidence you control"
                    className="w-full border border-black/15 rounded-xl px-3.5 py-2.5 text-xs text-[#111827] focus:outline-hidden focus:border-[#0E5A44] transition-colors"
                  />
                </div>
              </div>

              {/* Contact Disclaimer Line */}
              <p className="text-[10.5px] font-mono text-[#6B7280] leading-relaxed pt-1">
                Contact: [only as the current policy requires]. Anonymous reporting: [only if the policy permits — explained before you start].
              </p>

            </div>

            {/* Form Action Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/10">
              <button
                type="button"
                className="text-xs font-mono font-medium text-[#4B5563] border border-black/15 rounded-xl px-4 py-2.5 hover:bg-black/5 transition-colors cursor-pointer"
              >
                Simulate &ldquo;outcome unknown&rdquo;
              </button>

              <button
                type="button"
                className="bg-[#0E5A44] hover:bg-[#0A4634] text-white text-xs font-semibold px-6 py-2.5 rounded-xl transition-colors cursor-pointer shadow-xs"
              >
                Submit report
              </button>
            </div>

          </div>

          {/* Right Column: Context Image & Security Commitments */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Context Image Box */}
            <div className="relative w-full aspect-[4/3] rounded-[28px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
              <Image
                src="/images/res/7.png"
                alt="Minimalist workspace setup with laptop for safe vulnerability submission"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Checklist Box */}
            <div className="bg-white rounded-[24px] p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-4">
              
              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#0E5A44] shrink-0 mt-0.5" />
                <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
                  One idempotent submission — a retry returns the existing receipt.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#0E5A44] shrink-0 mt-0.5" />
                <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
                  Attachments only through approved, scanned channels — never rendered in the browser.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#0E5A44] shrink-0 mt-0.5" />
                <p className="text-xs text-[#4B5563] leading-relaxed font-normal">
                  Links you provide are treated as untrusted — never auto-fetched.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}