"use client";

import Image from "next/image";
import { useState } from "react";

const STAGES = [
  {
    number: "01",
    title: "Engage",
    subtitle: "Contracts",
    owner: "Contractual Authority",
    means: "Agreed terms, milestones, and deliverables are recorded.",
    doesNotMean: "Funds are not yet deposited or committed.",
  },
  {
    number: "02",
    title: "Fund",
    subtitle: "Milestones",
    owner: "Funding Party / Escrow",
    means:
      "Funds are securely deposited and locked against defined milestones.",
    doesNotMean: "Work has not started and deliverables are not approved.",
  },
  {
    number: "03",
    title: "Deliver",
    subtitle: "Milestones",
    owner: "Professional / Provider",
    means: "Work product or milestone deliverables are submitted for review.",
    doesNotMean: "Submission does not constitute final acceptance.",
  },
  {
    number: "04",
    title: "Accept",
    subtitle: "Milestones",
    owner: "Acceptance Authority",
    means: "Authorized acceptance is recorded for the milestone/version.",
    doesNotMean: "A release command was submitted or payout is complete.",
  },
  {
    number: "05",
    title: "Approve",
    subtitle: "Approval Workflows",
    owner: "Enterprise Reviewer",
    means: "Internal organizational sign-off is completed where mandated.",
    doesNotMean: "Does not replace client acceptance or fund release.",
  },
  {
    number: "06",
    title: "Release",
    subtitle: "Payments",
    owner: "Release Authority",
    means: "Instruction to release funds from escrow is executed.",
    doesNotMean: "Funds have not yet landed in the provider account.",
  },
  {
    number: "07",
    title: "Payout",
    subtitle: "Payments & Payouts",
    owner: "Financial Gateway / Bank",
    means: "Funds are transferred to the professional or firm payout account.",
    doesNotMean: "Taxes and separate transaction fees are not shown here.",
  },
  {
    number: "08",
    title: "HOLD / REFUND",
    subtitle: "DISPUTE RESOLUTION",
    owner: "Dispute / Mediation",
    means:
      "Active hold or refund workflow initiated due to dispute or cancellation.",
    doesNotMean: "Normal automated release is temporarily suspended.",
    isSpecial: true,
  },
  {
    number: "09",
    title: "Record",
    subtitle: "Records & Exports",
    owner: "Audit & Compliance",
    means: "Immutable audit trail and compliance export generated.",
    doesNotMean: "Active workflow steps are closed.",
  },
] as const;

export default function PaymentProtectionFlow() {
  const [activeStageIndex, setActiveStageIndex] = useState(3);

  const activeStage = STAGES[activeStageIndex];

  return (
    <section
      id="flow"
      className="relative w-full overflow-hidden bg-white px-6 py-16 text-[#0E2430] md:px-12 lg:px-20 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start text-left">
        {/* Header */}
        <div className="mb-12 flex w-full flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center space-x-2">
              <span className="h-[2px] w-6 bg-[#0B6657]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0B6657] md:text-sm">
                HOW THE FLOW WORKS
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-[#0E2430] sm:text-4xl lg:text-[42px]">
              Nine stages.{" "}
              <span className="text-[#0B6657]">Each with its own owner.</span>
            </h2>
          </div>

          <p className="max-w-xs text-xs text-gray-500 sm:text-sm lg:text-right">
            Select a stage to see what it means — and what it does not mean.
          </p>
        </div>

        {/* Stage Selector */}
        <div
          className="mb-8 grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-9"
          role="group"
          aria-label="Payment protection stages"
        >
          {STAGES.map((stage, idx) => {
            const isActive = activeStageIndex === idx;
            const isSpecial = "isSpecial" in stage && stage.isSpecial;

            return (
              <button
                key={stage.number}
                type="button"
                onClick={() => setActiveStageIndex(idx)}
                aria-pressed={isActive}
                aria-label={`Stage ${stage.number}: ${stage.title}`}
                className={`flex min-w-0 flex-col justify-between rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6657] focus-visible:ring-offset-2 ${
                  isActive
                    ? "border-[#0E2430] bg-[#0E2430] text-white shadow-md"
                    : `border-gray-200/80 bg-white text-[#0E2430] hover:border-gray-400 ${
                        isSpecial ? "border-dashed border-amber-300" : ""
                      }`
                }`}
              >
                <div>
                  <span className="mb-2 block font-mono text-[10px] text-gray-400">
                    {stage.number}
                  </span>

                  <h3
                    className={`mb-1 break-words text-sm font-bold ${
                      isActive
                        ? "text-white"
                        : isSpecial
                          ? "text-[#92400E]"
                          : "text-[#0E2430]"
                    }`}
                  >
                    {stage.title}
                  </h3>
                </div>

                <span
                  className={`mt-3 block truncate text-[10px] ${
                    isActive ? "text-gray-300" : "text-gray-500"
                  }`}
                >
                  {stage.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Details */}
        <div
          className="grid w-full grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-sm lg:grid-cols-12"
          aria-live="polite"
        >
          {/* Image */}
          <div className="relative h-[320px] w-full lg:col-span-5 lg:h-auto lg:min-h-[300px]">
            <Image
              src="/images/how/3.png"
              alt={`${activeStage.title} stage illustration`}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between bg-white p-8 text-left md:p-12 lg:col-span-7">
            <div>
              <div className="mb-4 flex items-center space-x-2">
                <span className="h-[2px] w-6 bg-[#0B6657]" />

                <span className="text-xs font-mono font-semibold uppercase tracking-wide text-[#0B6657]">
                  STAGE {activeStage.number} · {activeStage.subtitle}
                </span>
              </div>

              <h3 className="mb-8 border-b border-gray-100 pb-4 text-3xl font-bold text-[#0E2430] md:text-4xl">
                {activeStage.title}
              </h3>

              <div className="grid grid-cols-1 gap-6 text-xs sm:text-sm md:grid-cols-3">
                <div>
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-gray-400">
                    OWNER
                  </span>

                  <p className="font-bold leading-snug text-[#0E2430]">
                    {activeStage.owner}
                  </p>
                </div>

                <div>
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-gray-400">
                    WHAT IT MEANS
                  </span>

                  <p className="leading-relaxed text-gray-600">
                    {activeStage.means}
                  </p>
                </div>

                <div>
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-amber-700/80">
                    WHAT IT DOES NOT MEAN
                  </span>

                  <p className="leading-relaxed text-[#92400E]">
                    {activeStage.doesNotMean}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
