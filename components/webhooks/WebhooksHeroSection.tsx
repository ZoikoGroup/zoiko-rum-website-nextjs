"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";

const webhookQuestions = [
  {
    id: "event-payload",
    question: "Where are event and payload details?",
    answer:
      "Use the current Webhooks records published from approved technical sources.",
    actionText: "Browse event catalog",
    actionHref: "/docs/webhooks/catalog",
  },
  {
    id: "api-contracts",
    question: "Where are request/response API contracts?",
    answer:
      "Access versioned OpenAPI specifications and schema definitions directly from the verified repository.",
    actionText: "View API contracts",
    actionHref: "/docs/api",
  },
  {
    id: "implement-integration",
    question: "How do I implement the integration?",
    answer:
      "Follow step-by-step guides covering signature verification, payload parsing, and idempotency handling.",
    actionText: "Read implementation guide",
    actionHref: "/docs/webhooks/implementation",
  },
  {
    id: "service-health",
    question: "Is the developer service healthy now?",
    answer:
      "Check real-time uptime, delivery latency, and historical incident logs across all webhook regions.",
    actionText: "Check system status",
    actionHref: "/status",
  },
  {
    id: "verify-deliveries",
    question: "How are deliveries verified?",
    answer:
      "All webhook payloads are signed using HMAC-SHA256 headers to ensure authenticity and prevent tampering.",
    actionText: "View security docs",
    actionHref: "/docs/webhooks/security",
  },
  {
    id: "receive-event",
    question: "Can my organization receive this event?",
    answer:
      "Event availability depends on your organization's subscription tier, feature flags, and feature entitlement.",
    actionText: "Check organization limits",
    actionHref: "/settings/entitlements",
  },
];

export default function WebhooksHeroSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState(webhookQuestions[0]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Execute webhook search action
    }
  };

  return (
    <section
      id="webhooks-hero"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-16 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Full-bleed Hero Card Container */}
        <div className="relative overflow-hidden rounded-[32px] bg-gray-900 border border-black/10 shadow-[0_4px_12px_#0000001A]">
          <div className="relative min-h-[560px] sm:min-h-[620px] flex flex-col justify-between p-6 sm:p-12 lg:p-16">
            {/* Background Image */}
            <Image
              src="/images/webhooks/1.png"
              alt="Developers collaborating on event-driven webhook integrations"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              priority
            />

            {/* Dark Ambient Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/75 to-black/85 z-0" />

            {/* Main Interactive Content */}
            <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto my-auto gap-6 pt-4">
              {/* Category Breadcrumb Header */}
              <div className="flex items-center gap-2">
                <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                <span className="font-mono text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase">
                  DEVELOPERS / WEBHOOKS
                </span>
                <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-semibold leading-[1.08] tracking-tight text-white">
                Build event-driven <br />
                integrations{" "}
                <span className="text-[#9ED6CF]">from verified</span> <br />
                <span className="text-[#9ED6CF]">webhook contracts.</span>
              </h1>

              {/* Description Paragraph */}
              <p className="text-xs sm:text-sm lg:text-base text-gray-300 font-normal leading-relaxed max-w-2xl">
                Find source-controlled event definitions, payload context,
                delivery requirements, lifecycle information and security
                guidance. Exact availability and delivery behavior appear only
                when approved and current.
              </p>

              {/* Integrated Search Bar Box */}
              <div className="w-full max-w-2xl pt-2 flex flex-col items-start gap-2">
                <span className="font-mono text-[11px] font-medium text-gray-300 tracking-wider uppercase pl-1">
                  Search Webhooks
                </span>
                <form
                  onSubmit={handleSearchSubmit}
                  className="w-full bg-white rounded-2xl p-1.5 pl-4 sm:pl-5 border border-white/20 shadow-lg flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 grow">
                    <Search className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search events, payloads, delivery or verification"
                      className="w-full text-xs sm:text-sm text-[#111827] placeholder:text-gray-400 bg-transparent focus:outline-hidden font-normal"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-[#0E5A44] hover:bg-[#0A4333] text-white text-xs font-semibold px-5 py-2.5 sm:py-3 rounded-xl transition-colors cursor-pointer shrink-0 shadow-2xs"
                  >
                    Search
                  </button>
                </form>
              </div>

              {/* Action Link Group */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <Link
                  href="/docs/webhooks"
                  className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-xs font-bold text-[#111827] hover:bg-gray-100 transition-colors shadow-xs"
                >
                  Browse webhook documentation &rarr;
                </Link>

                <Link
                  href="/status"
                  className="inline-flex items-center justify-center text-xs font-semibold text-gray-300 hover:text-white transition-colors px-3 py-3"
                >
                  Check API Status &rarr;
                </Link>
              </div>
            </div>

            {/* Bottom Required Boundary Capsule */}
            <div className="relative z-10 mx-auto max-w-5xl pt-6">
              <div className="rounded-full border border-white/15 bg-[#E6C98F14] backdrop-blur-md px-5 py-2.5 text-center">
                <p className="text-[10px] sm:text-[11px] font-mono text-gray-300 font-normal leading-normal">
                  No event, payload schema, verification method, retry or limit
                  is authoritative unless it resolves to an approved technical
                  source.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
          {/* Left Column: Title & Direct Answer */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-semibold tracking-widest text-[#0E5A44] uppercase">
                &mdash; WHERE IS THE WEBHOOK CONTRACT?
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#111827] leading-[1.12]">
              Event truth lives <br />
              here &mdash; <span className="text-[#0E5A44]">
                everything
              </span>{" "}
              <br />
              <span className="text-[#0E5A44]">else is linked.</span>
            </h2>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-black/5 shadow-xs flex flex-col gap-3">
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-[#0E5A44] tracking-widest uppercase">
                DIRECT ANSWER
              </span>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                ZolkoRum Webhooks is the public presentation layer for approved
                event-driven integration contracts. It does not create event
                availability, delivery guarantees or organization entitlement.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Accordion & Safe Answer Card */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 bg-white rounded-3xl border border-black/5 shadow-xs overflow-hidden">
            {/* Question Selector List (Left of Right Column with #FCFBF9 background) */}
            <div className="sm:col-span-6 flex flex-col divide-y divide-gray-100 border-r border-gray-100 bg-[#FCFBF9]">
              {webhookQuestions.map((item) => {
                const isSelected = selectedQuestion.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedQuestion(item)}
                    className={`text-left px-5 py-4 text-xs sm:text-sm transition-colors cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "bg-[#111827] text-white font-medium"
                        : "bg-[#FCFBF9] text-gray-800 hover:bg-gray-100/60 font-normal"
                    }`}
                  >
                    <span>{item.question}</span>
                  </button>
                );
              })}
            </div>

            {/* Safe Answer Preview Card (Right of Right Column) */}
            <div className="sm:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-white">
              <div className="flex flex-col gap-4">
                <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-gray-400 tracking-widest uppercase">
                  &mdash; SAFE ANSWER
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-[#111827] leading-snug">
                  {selectedQuestion.question}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {selectedQuestion.answer}
                </p>
              </div>

              <div className="pt-8">
                <Link
                  href={selectedQuestion.actionHref}
                  className="inline-flex items-center justify-center rounded-xl bg-[#111827] hover:bg-black text-white text-xs font-semibold px-4 py-3 transition-colors shadow-xs"
                >
                  {selectedQuestion.actionText}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
