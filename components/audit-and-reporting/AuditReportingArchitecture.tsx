"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type TeamKey = "Procurement" | "Finance" | "Legal & compliance" | "Operations";

type UseCase = {
  team: TeamKey;
  title: string;
  steps: string[];
};

const USE_CASES: Record<TeamKey, UseCase> = {
  Procurement: {
    team: "Procurement",
    title: "Procurement reviews a program",
    steps: [
      "Open the Organization Reporting Workspace.",
      "Filter to a program, quarter and professional-services category.",
      "Review governed-engagement and approval signals with metric definitions.",
      "Drill into an engagement with an unusual number of scope changes.",
      "Inspect each change and approval event in the audit timeline.",
      "Create a scoped evidence export for internal procurement review — logged in the audit history.",
    ],
  },
  Finance: {
    team: "Finance",
    title: "Finance reconciles release references",
    steps: [
      "Open the payment protection read model across active engagement portfolios.",
      "Filter by escrow milestone release schedule and pending disbursement refs.",
      "Verify bilateral completion hashes and dual-key quorum sign-offs.",
      "Reconcile ledger reference timestamps against enterprise banking settlement cycles.",
      "Flag unmatched milestone acceptances or active hold states for controller review.",
      "Export verified payment reference dossier with zero operational state mutation.",
    ],
  },
  "Legal & compliance": {
    team: "Legal & compliance",
    title: "Legal investigates exception & quorum lineage",
    steps: [
      "Access the compliance review console across all governed entities.",
      "Filter to executed contract versions with material clause amendments.",
      "Trace approval signatures and recorded authority delegation profiles.",
      "Inspect full audit timeline lineage from proposal to terminal execution.",
      "Review exception dossiers and logged dispute mediation quorum records.",
      "Generate a sealed, tamper-evident regulatory compliance export package.",
    ],
  },
  Operations: {
    team: "Operations",
    title: "Operations monitors program delivery",
    steps: [
      "View real-time read projections across ongoing supplier engagements.",
      "Monitor deliverable acceptance rates against contractual milestone criteria.",
      "Identify bottlenecked approval paths and pending stakeholder actions.",
      "Review change order velocity across high-value service programs.",
      "Cross-reference supplier trust credentials and jurisdictional validity.",
      "Log operational audit review events without altering engagement state.",
    ],
  },
};

export default function AuditReportingArchitecture() {
  const [selectedTeam, setSelectedTeam] = useState<TeamKey>("Procurement");
  const activeUseCase = USE_CASES[selectedTeam];

  return (
    <section id="enterprise-use-cases" className="w-full bg-[#0B151E] text-white py-20 lg:py-28 relative overflow-hidden border-t border-b border-white/10">
      <div className="w-full max-w-[1344px] mx-auto px-6 sm:px-8 flex flex-col gap-10">
        {/* Section Header & Team Tab Switcher */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          {/* Left: Eyebrow and Headline */}
          <div className="flex flex-col gap-4 max-w-[760px]">
            <div className="inline-flex items-center gap-2.5">
              <div className="w-4 h-px bg-[#5EEAD4]" />
              <span className="text-[#5EEAD4] text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                Enterprise use cases
              </span>
            </div>

            <div className="flex flex-col">
              <h2 className="text-white text-4xl sm:text-5xl font-semibold font-['Geist'] leading-tight sm:leading-[56px]">
                Built for the teams
              </h2>
              <div className="text-[#5EEAD4] text-5xl sm:text-6xl font-normal font-['Instrument_Serif'] italic leading-tight sm:leading-[60px]">
                who review the work.
              </div>
            </div>
          </div>

          {/* Right: Team Switcher Container */}
          <div className="bg-[#FAF5EE] rounded-xl p-1.5 flex flex-wrap gap-1 max-w-[380px] shadow-sm">
            {(["Procurement", "Finance", "Legal & compliance", "Operations"] as TeamKey[]).map((team) => {
              const isSelected = selectedTeam === team;
              return (
                <button
                  key={team}
                  type="button"
                  onClick={() => setSelectedTeam(team)}
                  className={`min-h-10 px-3.5 py-2 rounded-lg text-sm transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white text-gray-900 font-semibold shadow-xs"
                      : "text-stone-600 hover:text-gray-900 font-normal"
                  }`}
                >
                  {team}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Main Layout: Photo Asset on Left, 6-Step Workflow Card on Right */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Photographic Asset image (32).png */}
          <div className="lg:col-span-5 w-full min-h-[460px] lg:min-h-[500px] relative rounded-3xl overflow-hidden shadow-2xl bg-[#07131B]">
            <Image
              src="/images/audit-and-reporting/image (32).png"
              alt="Enterprise team reviewing governed engagement metrics"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 520px"
              priority
            />
            <div className="absolute inset-0 rounded-3xl shadow-[inset_0px_0px_0px_1px_rgba(255,255,255,0.1)] pointer-events-none" />
          </div>

          {/* Right Column: White 6-Step Review Card */}
          <div className="lg:col-span-7 w-full bg-white text-gray-900 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            {/* Card Title */}
            <div className="pb-4">
              <h3 className="text-gray-900 text-2xl font-semibold font-['Geist'] leading-9">
                {activeUseCase.title}
              </h3>
            </div>

            {/* 6 Ordered Workflow Steps */}
            <div className="flex flex-col gap-3 py-2">
              {activeUseCase.steps.map((stepText, idx) => {
                const stepNum = idx + 1;
                const isLast = idx === activeUseCase.steps.length - 1;

                return (
                  <div key={stepNum} className="relative flex items-start gap-3.5">
                    {/* Connecting Line between steps */}
                    {!isLast && (
                      <div className="absolute left-4 top-8 w-px h-5 bg-stone-300 -translate-x-1/2" />
                    )}

                    {/* Number Badge */}
                    <div className="w-8 h-8 rounded-full bg-[#EAF3F1] border border-[#B9D7D2] text-teal-800 text-xs font-semibold font-['Geist_Mono'] flex items-center justify-center shrink-0">
                      {stepNum}
                    </div>

                    {/* Step Text */}
                    <div className="pt-1 flex-1">
                      <p className="text-gray-900 text-sm sm:text-base font-normal font-['Geist'] leading-6">
                        {stepText}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Card Padding / Separator */}
            <div className="pt-2" />
          </div>
        </div>

        {/* Bottom CTA Action Strip */}
        <div className="flex items-center gap-3 pt-2">
          <Link
            href="/request-demo"
            className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 bg-white hover:bg-stone-100 text-gray-900 rounded-xl text-base font-semibold font-['Geist'] transition-colors shadow-xs"
          >
            Request Enterprise Demo
          </Link>

          <Link
            href="https://app.zoikorum.com/login"
            className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 bg-transparent hover:bg-white/10 border border-white/30 text-white rounded-xl text-base font-medium font-['Geist'] transition-colors"
          >
            Enterprise Access
          </Link>
        </div>
      </div>
    </section>
  );
}
