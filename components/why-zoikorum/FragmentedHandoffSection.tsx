"use client";

import React from "react";
import Image from "next/image";

interface StepNode {
  label: string;
}

const HANDOFF_STEPS: StepNode[] = [
  { label: "Referral" },
  { label: "Directory" },
  { label: "Email" },
  { label: "Documents" },
  { label: "Approvals" },
  { label: "Payments" },
];

export default function FragmentedHandoffSection() {
  return (
    <section
      id="fragmented-handoff"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Context Image Card */}
        <div className="lg:col-span-6 relative w-full aspect-[4/3] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-100">
          <Image
            src="/images/why/2.png"
            alt="Professional working diligently at desk navigating fragmented service tools"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Right Column: Narrative & Handoff Pipeline */}
        <div className="lg:col-span-6 flex flex-col items-start">
          {/* Breadcrumb Header */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              THE PROBLEM WITH FRAGMENTED ENGAGEMENT
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-[48px] lg:text-[52px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
            Each handoff{" "}
            <span className="text-[#0E5A44]">can lose context.</span>
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#4B5563] font-normal leading-relaxed mb-8">
            Professional services often move through a patchwork of referrals,
            directories, email, documents, approvals and payment systems.
          </p>

          {/* Horizontal Stepper / Handoff Pipeline */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-8 w-full">
            {HANDOFF_STEPS.map((step, idx) => (
              <React.Fragment key={idx}>
                <div className="bg-white rounded-xl px-4 py-2.5 border border-black/10 shadow-2xs text-xs font-mono font-bold text-[#111827]">
                  {step.label}
                </div>
                {idx < HANDOFF_STEPS.length - 1 && (
                  <span className="text-xs font-mono text-[#0E5A44] font-bold">
                    &rarr; ?
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Resolution Description */}
          <p className="text-xs sm:text-sm text-[#4B5563] font-normal leading-relaxed bg-white rounded-2xl p-5 border border-black/10 shadow-[0_4px_12px_#0000001A]">
            Zoikorum is designed to keep the engagement connected: who is
            involved, what was agreed, who approved it, what was delivered, what
            state the payment is in and what record remains.
          </p>
        </div>
      </div>
    </section>
  );
}
