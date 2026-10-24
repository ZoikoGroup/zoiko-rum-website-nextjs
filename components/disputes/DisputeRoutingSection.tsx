"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ProblemOption {
  id: string;
  num: string;
  label: string;
  routeTag: string;
  routeTitle: string;
  isThisRoute: boolean;
  description: string;
  ctaText: string;
  ctaHref: string;
}

const PROBLEM_OPTIONS: ProblemOption[] = [
  {
    id: "scope-disagreement",
    num: "01",
    label: "Scope, delivery or acceptance disagreement",
    routeTag: "ROUTE · DISPUTE RESOLUTION",
    routeTitle: "Scope, delivery or acceptance disagreement",
    isThisRoute: true,
    description:
      "Contested engagement facts or outcomes belong here, linked to the source records.",
    ctaText: "Manage an Existing Engagement",
    ctaHref: "/engagements/manage",
  },
  {
    id: "payment-failed",
    num: "02",
    label: "Payment didn't complete or looks wrong",
    routeTag: "ROUTE · PAYMENT SUPPORT",
    routeTitle: "Billing or payment processing issue",
    isThisRoute: false,
    description:
      "Payment execution errors, pending transfers, and invoicing queries belong in Payment Support.",
    ctaText: "Contact Payment Support",
    ctaHref: "/support/payments",
  },
  {
    id: "unauthorized-payment",
    num: "03",
    label: "Suspicious or unauthorized payment",
    routeTag: "ROUTE · PAYMENT SECURITY",
    routeTitle: "Payment fraud or unauthorized charge",
    isThisRoute: false,
    description:
      "Unrecognized charges and account billing protection are handled immediately by Payment Security.",
    ctaText: "Report Payment Issue",
    ctaHref: "/security/payments",
  },
  {
    id: "harassment-abuse",
    num: "04",
    label: "Harassment, impersonation or abuse",
    routeTag: "ROUTE · TRUST & SAFETY",
    routeTitle: "Marketplace conduct or safety concern",
    isThisRoute: false,
    description:
      "Behavioral misconduct, threat, impersonation, or platform abuse routes directly to Trust & Safety.",
    ctaText: "Report a Concern",
    ctaHref: "/trust-safety/report",
  },
  {
    id: "unfair-review",
    num: "05",
    label: "A review seems unfair",
    routeTag: "ROUTE · REVIEW MODERATION",
    routeTitle: "Review accuracy or policy concern",
    isThisRoute: false,
    description:
      "Feedback accuracy concerns or review policy violations follow the Review Moderation path.",
    ctaText: "Request Review Moderation",
    ctaHref: "/reviews/moderation",
  },
  {
    id: "cancel-refund",
    num: "06",
    label: "Cancel or refund without contested facts",
    routeTag: "ROUTE · ENGAGEMENT CANCELLATION",
    routeTitle: "Standard cancellation or refund",
    isThisRoute: false,
    description:
      "Uncontested mutual cancellations or routine refund requests follow standard contract controls.",
    ctaText: "View Cancellation Terms",
    ctaHref: "/engagements/cancellation",
  },
];

export default function DisputeRoutingSection() {
  const [selectedId, setSelectedId] = useState<string>("scope-disagreement");

  const activeOption =
    PROBLEM_OPTIONS.find((item) => item.id === selectedId) ||
    PROBLEM_OPTIONS[0];

  return (
    <section
      id="is-this-a-dispute"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                IS THIS A DISPUTE?
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Use the right process <br />
              <span className="text-[#0E5A44]">for the right problem.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            Pick what happened. Only contested engagement facts belong in
            Dispute Resolution.
          </p>
        </div>

        {/* Master-Detail Interactive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Problem Options List */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {PROBLEM_OPTIONS.map((option) => {
              const isSelected = option.id === selectedId;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedId(option.id)}
                  className={`w-full text-left rounded-2xl p-4 transition-all cursor-pointer flex items-center justify-between gap-3 border ${
                    isSelected
                      ? "bg-[#E8F2EE] border-[#0E5A44] text-[#111827] shadow-2xs"
                      : "bg-white border-black/10 hover:bg-gray-50 text-[#4B5563]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                        isSelected
                          ? "bg-[#0E5A44] text-white"
                          : "bg-black/5 text-[#6B7280]"
                      }`}
                    >
                      {option.num}
                    </span>
                    <span className="text-xs sm:text-sm font-bold leading-snug">
                      {option.label}
                    </span>
                  </div>

                  {isSelected && (
                    <ArrowRight className="w-4 h-4 text-[#0E5A44] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Image with Overlay Floating Card */}
          <div className="lg:col-span-7 relative min-h-[480px] lg:min-h-[520px] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-900 flex flex-col justify-end p-6 sm:p-8">
            <Image
              src="/images/dis/9.png"
              alt="Platform user evaluating dispute routing options"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
              priority
            />

            {/* Ambient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            {/* Floating Detail Card */}
            <div className="relative z-10 bg-[#F7F5F0] rounded-[24px] p-6 border border-black/10 shadow-xl flex flex-col gap-3 transition-all">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#6B7280] uppercase">
                  {activeOption.routeTag}
                </span>

                {activeOption.isThisRoute ? (
                  <span className="text-[9.5px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#E1EDE8] text-[#0E5A44] uppercase tracking-wider border border-[#0E5A44]/20">
                    THIS ROUTE
                  </span>
                ) : (
                  <span className="text-[9.5px] font-mono font-bold px-2.5 py-1 rounded-full bg-gray-200 text-[#4B5563] uppercase tracking-wider border border-black/10">
                    EXTERNAL ROUTE
                  </span>
                )}
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#111827]">
                {activeOption.routeTitle}
              </h3>

              <p className="text-xs text-[#6B7280] font-normal leading-relaxed">
                {activeOption.description}
              </p>

              <div className="pt-2">
                <Link
                  href={activeOption.ctaHref}
                  className="inline-flex items-center justify-center rounded-xl bg-[#0F151B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1f2937] transition-colors"
                >
                  {activeOption.ctaText}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
