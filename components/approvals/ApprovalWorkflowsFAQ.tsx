"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Minus, ArrowRight } from "lucide-react";

export default function ApprovalWorkflowsFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What are ZoikoRum Approval Workflows?",
      answer:
        "ZoikoRum Approval Workflows govern enterprise decisions across contracts, SOWs, change orders, milestones, and payment prerequisites with version-aware routing and auditability.",
    },
    {
      question: 'What does "multi-level approval" mean?',
      answer:
        "Multi-level approval allows routing decisions through sequential, parallel (all-required), any-of, or quorum models based on configured policy profiles and delegation boundaries.",
    },
    {
      question: "How does Approval Workflows differ from Policy Engine?",
      answer:
        "The Policy Engine defines rules, authority criteria, and required steps, whereas Approval Workflows executes the resolved plan, routes notifications, collects decisions, and records history.",
    },
    {
      question: "Can approvals be tied to contracts and SOWs?",
      answer:
        "Yes. Decisions bind directly to specific versions of contracts and SOWs. Material updates automatically signal stale context or trigger re-approval rules.",
    },
    {
      question: "Can ZoikoRum approve payments automatically?",
      answer:
        "No. Approval Workflows validates prerequisites and records human authority decisions. Payment release remains under the control of connected financial and payment protection systems.",
    },
    {
      question: "What happens if an approver is unavailable?",
      answer:
        "Time-bounded delegation rules route the request to an authorized backup contact, or escalation reminders trigger according to defined deadlines without auto-approving by timeout.",
    },
    {
      question: "What happens if the contract changes after approval?",
      answer:
        "Contract changes generate a new version reference. The prior approval is preserved in audit history, and the updated version triggers a re-plan or re-approval step.",
    },
    {
      question: "Can a professional see internal approval details?",
      answer:
        "No. Internal routing mechanics, approver identities, and private comments are hidden. Professionals see only safe, permissioned overall status updates.",
    },
    {
      question: "Does AI make approval decisions?",
      answer:
        "Never. Responsible AI only assists with summaries, change diffs, and queue ordering. Final decisions are attributed strictly to authenticated human actors.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start w-full">
          {/* Left Column: Header, Image & CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              {/* Top Tag */}
              <div className="flex items-center gap-3 mb-6">
                <span className="w-6 h-[1px] bg-[#0A6660]"></span>
                <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                  QUESTIONS
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-left tracking-tight leading-[1.08] mb-10">
                Approval Workflows,{" "}
                <span className="text-[#0A6660] block">answered.</span>
              </h1>

              {/* Thumbnail Image */}
              <div className="relative rounded-3xl overflow-hidden aspect-[16/11] w-full max-w-md bg-neutral-200 border border-[#E6E2D8] shadow-sm mb-8">
                <Image
                  src="/images/app/19.png"
                  alt="Approval Workflows FAQ"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Talk to Sales CTA Link */}
            <a
              href="#"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1A1A1A] hover:text-[#0A6660] transition-colors self-start"
            >
              Talk to Sales
              <ArrowRight className="w-4 h-4 text-[#0A6660]" />
            </a>
          </div>

          {/* Right Column: Accordion Questions List */}
          <div className="lg:col-span-7 flex flex-col border-t border-[#E6E2D8] w-full">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="border-b border-[#E6E2D8] transition-colors"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none group"
                  >
                    <span className="text-xs sm:text-sm md:text-base font-semibold text-[#1A1A1A] group-hover:text-[#0A6660] transition-colors">
                      {faq.question}
                    </span>
                    <div className="w-7 h-7 rounded-full border border-[#E6E2D8] bg-white flex items-center justify-center flex-shrink-0 group-hover:border-[#0A6660] transition-colors">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 text-[#0A6660]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 text-[#555555] group-hover:text-[#0A6660]" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pr-10 text-xs sm:text-sm text-[#555555] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
