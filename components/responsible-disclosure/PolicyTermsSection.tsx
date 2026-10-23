"use client";

import React from "react";

interface TermCard {
  tag: string;
  title: string;
  description: string;
}

const TERM_CARDS: TermCard[] = [
  {
    tag: "COORDINATED DISCLOSURE",
    title: "Per current policy",
    description:
      "No invented disclosure deadline or confidentiality obligation.",
  },
  {
    tag: "SAFE HARBOR / LEGAL",
    title: "Exact approved wording",
    description: "Shown only as Legal/Security approve it — never paraphrased.",
  },
  {
    tag: "BUG BOUNTY / REWARD",
    title: "Not implied",
    description:
      "Any program, eligibility or payment needs a current approved source.",
  },
  {
    tag: "RECOGNITION / CREDIT",
    title: "Only if offered",
    description: "No automatic public credit.",
  },
] as const;

export default function PolicyTermsSection() {
  return (
    <section
      id="policy-terms"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                DISCLOSURE, SAFE HARBOR &amp; BOUNTY
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-3xl">
              Reporting doesn&apos;t <br />
              create permissions <span className="text-[#0E5A44]">or</span>{" "}
              <br />
              <span className="text-[#0E5A44]">rewards by implication.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            Testing authorization, safe-harbor language, bounty eligibility,
            payment, credit and publication expectations apply only when the
            current approved policy explicitly states them.
          </p>
        </div>

        {/* 4 Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {TERM_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[24px] p-6 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#9CA3AF] uppercase">
                  {card.tag}
                </span>

                <h3 className="text-base font-bold text-[#111827]">
                  {card.title}
                </h3>
              </div>

              <p className="text-xs text-[#6B7280] font-normal leading-relaxed pt-3 border-t border-black/5">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
