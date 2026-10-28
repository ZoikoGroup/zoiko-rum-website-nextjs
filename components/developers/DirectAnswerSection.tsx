"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow, SectionHeading, sectionX } from "./shared";

const QUESTIONS = [
  {
    q: "Where are the API contracts?",
    a: "Use canonical API Documentation — this overview doesn’t restate syntax.",
    cta: "Go to API Documentation",
    href: "/api-documentation",
  },
  {
    q: "Can I receive events?",
    a: "Webhooks documents source-approved events and their delivery and security semantics, where available.",
    cta: "Go to Webhooks",
    href: "/developers/webhooks",
  },
  {
    q: "How do I connect my system?",
    a: "Integration Guides hold the approved patterns and prerequisites for connecting systems to ZoikoRum.",
    cta: "Browse Integration Guides",
    href: "/developers/guides",
  },
  {
    q: "Is the API operational?",
    a: "API Status is the live source for operational state — health is never hard-coded on this page.",
    cta: "Check API Status",
    href: "/developers/status",
  },
  {
    q: "Can our enterprise integrate?",
    a: "Enterprise integration depends on approved access and agreements. Start with Enterprise to scope it.",
    cta: "Explore Enterprise",
    href: "/enterprises",
  },
  {
    q: "What authentication is used?",
    a: "Authentication methods are named only in API Documentation, once the authoritative source establishes them.",
    cta: "Go to API Documentation",
    href: "/api-documentation",
  },
] as const;

export default function DirectAnswerSection() {
  const [active, setActive] = useState(0);
  const current = QUESTIONS[active];

  return (
    <section id="direct-answer" className="scroll-mt-24 bg-[#F6F4EE] py-20 lg:py-28">
      <div
        className={`${sectionX} grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}
      >
        <div>
          <Eyebrow>Can we integrate ZoikoRum?</Eyebrow>
          <SectionHeading
            lead="Start with the question —"
            accent="we’ll show the owner."
          />
          <div className="mt-8 rounded-3xl border border-[#12181D]/10 bg-white p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-[#0F6B5E]">
              Direct answer
            </p>
            <p className="mt-2 text-lg leading-7 text-[#12181D]">
              ZoikoRum provides a public developer surface for enterprise
              integration. The Overview helps technical teams find the source
              that owns API, webhook, implementation and operational-status
              details; it does not create production contracts or access.
            </p>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-3xl border border-[#12181D]/10 bg-white sm:flex-row">
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Developer questions"
            className="flex shrink-0 flex-col border-b border-[#E7E4DA] bg-[#FAF9F6] sm:w-60 sm:border-b-0 sm:border-r"
          >
            {QUESTIONS.map((item, i) => (
              <button
                key={item.q}
                type="button"
                role="tab"
                id={`dq-tab-${i}`}
                aria-selected={active === i}
                aria-controls="dq-panel"
                onClick={() => setActive(i)}
                className={`min-h-12 border-b border-[#E7E4DA] px-4 py-3.5 text-left text-sm transition-colors last:border-b-0 ${
                  active === i
                    ? "bg-[#12181D] font-medium text-white"
                    : "text-[#2B3338] hover:bg-[#F0EEE7]"
                }`}
              >
                {item.q}
              </button>
            ))}
          </div>

          <div
            id="dq-panel"
            role="tabpanel"
            aria-labelledby={`dq-tab-${active}`}
            className="flex flex-1 flex-col justify-center p-6 sm:p-8"
          >
            <p className="flex items-center gap-2.5 font-mono text-sm uppercase tracking-[0.16em] text-[#4B5650]">
              <span aria-hidden="true" className="block h-px w-4 bg-[#4B5650]" />
              Safe answer
            </p>
            <h3 className="mt-4 text-lg font-semibold text-[#12181D]">
              {current.q}
            </h3>
            <p className="mt-2 max-w-md text-base leading-6 text-[#4B5650]">
              {current.a}
            </p>
            <Link
              href={current.href}
              className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-[10px] bg-[#12181D] px-5 text-base font-medium text-white transition-opacity hover:opacity-90"
            >
              {current.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
