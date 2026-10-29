"use client";

import React, { useState } from "react";
import Link from "next/link";

interface QuestionTab {
  id: string;
  question: string;
  safeAnswerTitle: string;
  safeAnswerBody: string;
  ctaText: string;
  ctaHref: string;
}

const QUESTION_TABS: QuestionTab[] = [
  {
    id: "how-to-integrate",
    question: "How do I integrate ZoikoRum?",
    safeAnswerTitle: "How do I integrate ZoikoRum?",
    safeAnswerBody:
      "Use an approved Integration Guide that matches your source-defined context and prerequisites.",
    ctaText: "Browse Integration Guides",
    ctaHref: "#integration-guides",
  },
  {
    id: "api-operations",
    question: "What are the exact API operations?",
    safeAnswerTitle: "What are the exact API operations?",
    safeAnswerBody:
      "Exact API operations, path parameters, and request schemas exist only in official API Documentation.",
    ctaText: "View API Documentation",
    ctaHref: "#api-docs",
  },
  {
    id: "available-events",
    question: "Which webhook events are available?",
    safeAnswerTitle: "Which webhook events are available?",
    safeAnswerBody:
      "Review the Webhook Event Catalog for current, source-backed event definitions and versions.",
    ctaText: "Explore Event Catalog",
    ctaHref: "#event-catalog",
  },
  {
    id: "authentication",
    question: "What authentication is used?",
    safeAnswerTitle: "What authentication is used?",
    safeAnswerBody:
      "Authentication and token exchange requirements are governed strictly by Security Disclosures and API specs.",
    ctaText: "Review Security Guidance",
    ctaHref: "#security",
  },
  {
    id: "external-system",
    question: "Is a named external system supported?",
    safeAnswerTitle: "Is a named external system supported?",
    safeAnswerBody:
      "Integrations rely on canonical Webhook contracts and verified payloads, independent of unvetted third-party tools.",
    ctaText: "Check Supported Patterns",
    ctaHref: "#patterns",
  },
  {
    id: "service-operational",
    question: "Is the service operational right now?",
    safeAnswerTitle: "Is the service operational right now?",
    safeAnswerBody:
      "Check API Status for real-time developer-service health, incidents, and performance telemetry.",
    ctaText: "Check API Status",
    ctaHref: "#status",
  },
];

export default function HowDoIIntegrateSection() {
  const [activeTabId, setActiveTabId] = useState<string>("how-to-integrate");

  const activeTab =
    QUESTION_TABS.find((tab) => tab.id === activeTabId) || QUESTION_TABS[0];

  return (
    <section
      id="how-do-i-integrate"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Title & Direct Answer Card */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                HOW DO I INTEGRATE?
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              Patterns here <br />
              <span className="text-[#0E5A44]">— contracts at</span> <br />
              <span className="text-[#0E5A44]">their source.</span>
            </h2>
          </div>

          {/* Direct Answer White Card */}
          <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-3">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
              DIRECT ANSWER
            </span>
            <p className="text-xs sm:text-[13px] text-[#4B5563] leading-relaxed font-normal">
              Integration Guides is ZoikoRum’s public implementation-guidance
              library for approved integration patterns and prerequisites. It
              explains how verified technical sources fit together without
              creating new production contracts or access.
            </p>
          </div>
        </div>

        {/* Right Column: Split Interactive Card (Tabs Left / Safe Answer Right) */}
        <div className="lg:col-span-7 bg-white rounded-[32px] border border-black/10 shadow-[0_4px_12px_#0000001A] overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch min-h-[460px]">
          {/* Question Tabs (Left Sub-column) */}
          <div className="sm:col-span-5 border-b sm:border-b-0 sm:border-r border-black/10 flex flex-col divide-y divide-black/10 bg-white">
            {QUESTION_TABS.map((tab) => {
              const isActive = activeTabId === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`p-4 sm:p-4 text-left transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#0F151B] text-white font-semibold"
                      : "bg-[#FCFBF9] text-[#4B5563] hover:bg-gray-50 hover:text-[#111827]"
                  }`}
                >
                  <span className="text-xs sm:text-[12.5px] leading-snug block">
                    {tab.question}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Safe Answer Display Area (Right Sub-column) */}
          <div className="sm:col-span-7 p-6 sm:p-10 flex flex-col justify-center items-start gap-6 bg-white">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#0E5A44] uppercase">
                SAFE ANSWER
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                {activeTab.safeAnswerTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal">
                {activeTab.safeAnswerBody}
              </p>
            </div>

            <Link
              href={activeTab.ctaHref}
              className="inline-flex items-center justify-center bg-[#0F151B] hover:bg-black text-white text-xs font-semibold px-5 py-3 rounded-xl transition-colors cursor-pointer shadow-xs mt-2"
            >
              {activeTab.ctaText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
