"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileCode, CheckCircle2, FileEdit, Flag, ShieldCheck, Lock, AlertCircle, Scale, Check } from "lucide-react";

type TabKey = "contracts" | "payment" | "disputes";

interface TabContent {
  subhead: string;
  description: string;
  cardTitle: string;
  rows: {
    icon: React.ElementType;
    title: string;
    subtitle: string;
    badgeText: string;
    badgeVariant?: "default" | "success";
  }[];
}

const tabData: Record<TabKey, TabContent> = {
  contracts: {
    subhead: "Contracts, controls and\nengagement records",
    description:
      "Professional services often fail at the handoffs: a proposal changes, an approval is unclear, a milestone is interpreted differently, or a key decision is buried in email. Zoikorum is designed to make those handoffs explicit. Scope, version history, approvals, signatures, milestones, acceptance and relevant payment events can form a coherent engagement record.",
    cardTitle: "Engagement record",
    rows: [
      {
        icon: FileCode,
        title: "Scope version 3",
        subtitle: "Replaces v2 · changes tracked",
        badgeText: "Current",
        badgeVariant: "default",
      },
      {
        icon: CheckCircle2,
        title: "Approval",
        subtitle: "VP and Legal · recorded with authority",
        badgeText: "Approved",
        badgeVariant: "success",
      },
      {
        icon: FileEdit,
        title: "Agreement",
        subtitle: "Signed by both parties",
        badgeText: "Executed",
        badgeVariant: "success",
      },
      {
        icon: Flag,
        title: "Milestone 1",
        subtitle: "Accepted by buyer",
        badgeText: "Accepted",
        badgeVariant: "success",
      },
    ],
  },
  payment: {
    subhead: "Payment protection linked\nto verified delivery state",
    description:
      "Where supported, funding, holding and release are tied directly to agreed milestones, documented acceptance criteria and explicit approvals — rather than treated as a separate, detached checkout event.",
    cardTitle: "Payment lifecycle record",
    rows: [
      {
        icon: Lock,
        title: "Escrow funded",
        subtitle: "Milestone 1 deposit secured in trust",
        badgeText: "Funded",
        badgeVariant: "success",
      },
      {
        icon: FileCode,
        title: "Deliverables submitted",
        subtitle: "Source files & audit review uploaded",
        badgeText: "Under review",
        badgeVariant: "default",
      },
      {
        icon: CheckCircle2,
        title: "Acceptance approved",
        subtitle: "Buyer sign-off matching criteria",
        badgeText: "Approved",
        badgeVariant: "success",
      },
      {
        icon: Flag,
        title: "Payment released",
        subtitle: "Automatic disbursement to provider",
        badgeText: "Released",
        badgeVariant: "success",
      },
    ],
  },
  disputes: {
    subhead: "Disputes resolved with\nobjective evidence records",
    description:
      "When disagreements arise, Zoikorum provides a structured, evidence-based dispute process grounded in the recorded timeline, approved deliverables, and explicit acceptance criteria rather than subjective recollection.",
    cardTitle: "Dispute resolution record",
    rows: [
      {
        icon: AlertCircle,
        title: "Inquiry recorded",
        subtitle: "Milestone deliverable review requested",
        badgeText: "Logged",
        badgeVariant: "default",
      },
      {
        icon: ShieldCheck,
        title: "Evidence compiled",
        subtitle: "Scope v3 and milestones cross-referenced",
        badgeText: "Verified",
        badgeVariant: "success",
      },
      {
        icon: Scale,
        title: "Fair review evaluation",
        subtitle: "Neutral mediation under platform terms",
        badgeText: "In review",
        badgeVariant: "default",
      },
      {
        icon: Check,
        title: "Resolution executed",
        subtitle: "Binding mutual agreement recorded",
        badgeText: "Resolved",
        badgeVariant: "success",
      },
    ],
  },
};

export default function HandoffsSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("contracts");
  const content = tabData[activeTab];

  return (
    <section className="relative w-full bg-[#F5F5F4] py-20 lg:py-24 text-gray-900 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-0">
        
        {/* Pre-title & Tag */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-5 h-0.5 bg-teal-700 rounded-full" />
          <span className="text-emerald-800 text-base font-semibold font-['Schibsted_Grotesk'] leading-6">
            Contracts, payment protection and disputes
          </span>
        </div>

        {/* Main Heading */}
        <h2 className="text-gray-900 text-3xl sm:text-4xl lg:text-5xl font-bold font-['Schibsted_Grotesk'] leading-[1.15] lg:leading-[53px] tracking-tight max-w-[700px] mb-8">
          Where professional services<br />usually fail: the handoffs.
        </h2>

        {/* Segmented Pill Tabs */}
        <div className="inline-flex items-center bg-gray-200 rounded-[999px] p-1 mb-12 sm:mb-14">
          <button
            type="button"
            onClick={() => setActiveTab("contracts")}
            className={`relative px-5 py-2.5 rounded-[999px] text-base font-semibold font-['Schibsted_Grotesk'] transition-all duration-200 ${
              activeTab === "contracts"
                ? "bg-white text-gray-900 shadow-[0px_8px_24px_-12px_rgba(20,32,43,0.18)] shadow-[0px_1px_2px_0px_rgba(20,32,43,0.06)]"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Contracts &amp; records
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("payment")}
            className={`relative px-5 py-2.5 rounded-[999px] text-base font-semibold font-['Schibsted_Grotesk'] transition-all duration-200 ${
              activeTab === "payment"
                ? "bg-white text-gray-900 shadow-[0px_8px_24px_-12px_rgba(20,32,43,0.18)] shadow-[0px_1px_2px_0px_rgba(20,32,43,0.06)]"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Payment protection
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("disputes")}
            className={`relative px-5 py-2.5 rounded-[999px] text-base font-semibold font-['Schibsted_Grotesk'] transition-all duration-200 ${
              activeTab === "disputes"
                ? "bg-white text-gray-900 shadow-[0px_8px_24px_-12px_rgba(20,32,43,0.18)] shadow-[0px_1px_2px_0px_rgba(20,32,43,0.06)]"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Disputes &amp; fair process
          </button>
        </div>

        {/* Content Row: Left Narrative + Right Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-14"
          >
            {/* Left Narrative */}
            <div className="w-full lg:w-[472px] lg:max-w-[472px] flex-shrink-0 flex flex-col items-start pt-2">
              <h3 className="text-gray-900 text-2xl sm:text-3xl font-bold font-['Schibsted_Grotesk'] leading-tight sm:leading-9 mb-6 whitespace-pre-line">
                {content.subhead}
              </h3>
              <p className="text-gray-700 text-base lg:text-lg font-normal font-['Schibsted_Grotesk'] leading-7">
                {content.description}
              </p>
            </div>

            {/* Right Card: Engagement Record */}
            <div className="w-full lg:w-[714px] lg:max-w-[714px] flex-shrink-0 bg-white rounded-3xl p-6 sm:p-7 outline outline-1 outline-offset-[-1px] outline-zinc-300 shadow-[0px_22px_44px_-18px_rgba(20,32,43,0.30)]">
              {/* Header */}
              <div className="flex items-center justify-between pb-5 mb-5 border-b border-zinc-100">
                <span className="text-gray-900 text-base font-bold font-['Schibsted_Grotesk'] leading-7">
                  {content.cardTitle}
                </span>
                <span className="px-3 py-1 rounded-[999px] outline outline-1 outline-offset-[-1px] outline-stone-300 text-gray-600 text-xs font-medium font-['Schibsted_Grotesk'] leading-4">
                  Example
                </span>
              </div>

              {/* Status Rows */}
              <div className="space-y-3.5">
                {content.rows.map((row, idx) => {
                  const RowIcon = row.icon;
                  return (
                    <div
                      key={idx}
                      className="w-full h-16 px-4 bg-stone-100 rounded-2xl outline outline-1 outline-offset-[-1px] outline-zinc-300 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="size-9 rounded-[10px] bg-white outline outline-1 outline-offset-[-1px] outline-zinc-300 flex items-center justify-center text-emerald-800 flex-shrink-0">
                          <RowIcon className="w-4 h-4 stroke-[1.8]" />
                        </div>
                        <div>
                          <div className="text-gray-900 text-base font-normal font-['Schibsted_Grotesk'] leading-6">
                            {row.title}
                          </div>
                          <div className="text-gray-600 text-xs font-normal font-['Schibsted_Grotesk'] leading-5">
                            {row.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-200 rounded-[999px] px-3.5 py-1 flex items-center justify-center">
                        <span
                          className={`text-xs font-semibold font-['Schibsted_Grotesk'] leading-4 ${
                            row.badgeVariant === "success"
                              ? "text-emerald-800"
                              : "text-gray-700"
                          }`}
                        >
                          {row.badgeText}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
