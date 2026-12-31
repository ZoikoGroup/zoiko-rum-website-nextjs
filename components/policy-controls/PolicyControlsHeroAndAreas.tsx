"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface QuickCard {
  readonly title: string;
  readonly summary: string;
  readonly cta: string;
  readonly href: string;
}

interface PolicyAreaRow {
  readonly area: string;
  readonly covers: string;
  readonly settle: string;
}

interface CalloutNote {
  readonly title: string;
  readonly body: string;
}

const QUICK_CARDS: readonly QuickCard[] = [
  {
    title: "What rules apply?",
    summary:
      "Category, budget, supplier, documents and location can all shape a policy.",
    cta: "See policy areas",
    href: "#areas-a-policy-can-cover",
  },
  {
    title: "What if we need an exception?",
    summary:
      "It needs a reason, an authorized review, an outcome and a record.",
    cta: "See how exceptions work",
    href: "#exceptions-and-records",
  },
  {
    title: "Who governs changes?",
    summary:
      "Each policy needs an owner, a review, an effective date and a way to tell people.",
    cta: "See how policies change",
    href: "#policy-governance",
  },
] as const;

const POLICY_AREA_ROWS: readonly PolicyAreaRow[] = [
  {
    area: "Spend and thresholds",
    covers: "A purchase above a set amount may need extra review.",
    settle:
      "What is the amount, in which currency, and is the amount itself included?",
  },
  {
    area: "Supplier eligibility",
    covers: "A supplier may need to meet criteria or provide evidence.",
    settle: "Which evidence counts, and how current must it be?",
  },
  {
    area: "Service categories",
    covers: "Some services may be permitted, and others may trigger a review.",
    settle: "Which categories are allowed, and what triggers a closer look?",
  },
  {
    area: "Required documents",
    covers: "A request may need a brief, an agreement, approvals or evidence.",
    settle: "Which documents must be ready, and at what stage?",
  },
  {
    area: "Jurisdiction",
    covers: "Rules can differ by region and by contract.",
    settle: "Which local rules apply, and who confirms them?",
  },
] as const;

const CALLOUT_NOTES: readonly CalloutNote[] = [
  {
    title: "Eligible doesn't mean best.",
    body: "A supplier can meet your policy and still be the wrong choice for the work.",
  },
  {
    title: "No policy found doesn't mean no rules.",
    body: "Ask the policy owner before you go ahead.",
  },
] as const;

export default function PolicyControlsHeroAndAreas() {
  return (
    <>
      {/* 1. Dark Teal Hero + Overlapping Quick Cards Split */}
      <section
        id="policy-controls-hero"
        className="w-full bg-[#0B6E69] pt-14 sm:pt-16 lg:pt-20 pb-0 px-4 md:px-8 lg:px-12 antialiased text-white"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 flex flex-col gap-5">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/75"
              >
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <Link
                  href="/enterprise"
                  className="hover:text-white transition-colors"
                >
                  Enterprise
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-white">Policy Controls</span>
              </nav>

              <h1 className="text-5xl sm:text-6xl lg:text-[68px] font-bold tracking-tight text-white leading-[1.02]">
                Policy
                <br />
                Controls
              </h1>
            </div>

            <div className="lg:col-span-6 flex flex-col items-start gap-5 lg:pt-8">
              <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
                Explore how enterprise procurement policies can define
                expectations for sourcing, approvals, exceptions and oversight.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/enterprise/contact"
                  className="inline-flex items-center justify-center rounded-full bg-white hover:bg-[#F5F5F2] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#102029] transition-colors"
                >
                  Discuss Enterprise Requirements
                </Link>
                <Link
                  href="/enterprise/procurement"
                  className="inline-flex items-center justify-center rounded-full border border-white/35 hover:bg-white/10 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
                >
                  Explore Enterprise Procurement
                </Link>
              </div>

              <div className="w-full max-w-xl border-t border-white/20 pt-3.5">
                <p className="text-xs text-white/70 leading-relaxed">
                  Capabilities depend on approved product scope, configuration
                  and contractual terms.
                </p>
              </div>
            </div>
          </div>

          {/* Overlapping Cards Bridge into Warm Off-White Below */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 -mb-14 sm:-mb-16 relative z-10">
            {QUICK_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group rounded-2xl bg-white border border-black/5 shadow-[0_12px_30px_#00000014] p-6 sm:p-7 flex flex-col justify-between gap-6 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex flex-col gap-2">
                  <h2 className="text-base sm:text-lg font-bold text-[#102029] leading-snug">
                    {card.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#52605D] leading-relaxed">
                    {card.summary}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E6A58] group-hover:text-[#094333] transition-colors">
                  <span>{card.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Areas a Policy Can Cover */}
      <section
        id="areas-a-policy-can-cover"
        className="w-full bg-[#F5F5F2] pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 md:px-8 lg:px-12 antialiased text-[#102029]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102029]">
              Areas a policy can cover
            </h2>
            <p className="text-sm text-[#52605D] leading-relaxed">
              These are examples to discuss with your team, not settings that
              are already switched on.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] table-fixed border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-black/10 text-xs font-semibold text-[#52605D]">
                  <th className="w-[24%] py-3.5 pr-4">Area</th>
                  <th className="w-[38%] py-3.5 pr-6">
                    What a policy may cover
                  </th>
                  <th className="w-[38%] py-3.5">What to settle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {POLICY_AREA_ROWS.map((row) => (
                  <tr key={row.area} className="align-top">
                    <th
                      scope="row"
                      className="py-5 pr-4 font-bold text-[#102029]"
                    >
                      {row.area}
                    </th>
                    <td className="py-5 pr-6 text-[#34403D] leading-relaxed">
                      {row.covers}
                    </td>
                    <td className="py-5 text-[#34403D] leading-relaxed">
                      {row.settle}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            {CALLOUT_NOTES.map((note) => (
              <div
                key={note.title}
                className="rounded-2xl bg-[#DCEBE6] p-6 flex flex-col gap-1.5"
              >
                <h3 className="text-sm font-bold text-[#102029]">
                  {note.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#34403D] leading-relaxed">
                  {note.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
