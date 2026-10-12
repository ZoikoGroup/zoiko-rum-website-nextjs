"use client";

import React, { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "What is ZoikoRum for Teams?",
    answer:
      "ZoikoRum for Teams is the team-level solution for sourcing and managing external specialist capacity. It helps business teams find professional expertise, share shortlists, keep roles and engagement context visible, and retain a coherent record from requirement through completion.",
  },
  {
    question: "How is For Teams different from For Enterprises?",
    answer:
      "For Teams focuses on shared sourcing and engagement coordination for project-level needs. For Enterprises adds organization-wide policy, identity integrations, approval routing, and portfolio controls.",
  },
  {
    question: "Can team members collaborate on a shortlist?",
    answer:
      "Yes, team members can share candidates, add private evaluation notes, and review profile credentials together in a unified workspace context.",
  },
  {
    question:
      "Does being on the team mean I can approve contracts or payments?",
    answer:
      "No. Team collaboration roles (like requester or evaluator) do not silently grant budget or contract authority. Approval authority remains explicit and configurable.",
  },
  {
    question: "Can teams see professional verification information?",
    answer:
      "Yes, source-backed facts and verified credentials are visible directly within the candidate profile and shortlist view.",
  },
  {
    question: "How are proposals and contracts handled?",
    answer:
      "Proposals, SOW versions, and executed contracts are linked directly to the engagement workspace, keeping versions clear and accessible.",
  },
  {
    question: "Can teams track milestones and payment status?",
    answer:
      "Yes, teams can monitor delivery progress, milestone acceptance, and associated payment states based on their role permissions.",
  },
  {
    question: "Can we reuse a previous team requirement?",
    answer:
      "Yes, you can create a reusable brief from a past requirement draft to kickstart new engagements without starting from scratch.",
  },
  {
    question: "Does ZoikoRum use AI to choose the professional for us?",
    answer:
      "No. AI tools assist with discovery and summarization, but final selection, evaluation, and contracting decisions remain under human team control.",
  },
  {
    question: "Is ZoikoRum a staffing or workforce-management system?",
    answer:
      "No, ZoikoRum is an outcome-based professional services platform designed for structured engagements rather than permanent headcount tracking.",
  },
  {
    question: "Can teams work with professionals globally?",
    answer:
      "Yes, ZoikoRum surfaces cross-border engagement details, jurisdiction constraints, and eligibility context where relevant.",
  },
  {
    question: "How do we get started?",
    answer:
      "You can post a requirement or explore vetted professionals directly through the For Teams workspace.",
  },
] as const;

export default function TeamFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full bg-[#f3f4f0] text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Info */}
        <div className="lg:col-span-4 flex flex-col items-start text-left lg:sticky lg:top-24">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657] uppercase">
              Questions teams ask
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.1] tracking-tight text-[#0E2430] mb-4">
            Frequently asked questions
          </h2>

          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Working out whether your team needs enterprise controls?
          </p>
        </div>

        {/* Right Column: FAQ Accordion */}
        <div className="lg:col-span-8 flex flex-col w-full">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border-b border-gray-300/70 py-6 flex flex-col items-start text-left w-full"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex items-center justify-between w-full text-left font-bold text-base md:text-lg text-[#0E2430] focus:outline-none group"
                >
                  <span className="group-hover:text-[#0B6657] transition-colors pr-4">
                    {item.question}
                  </span>
                  <span className="p-1 rounded-full text-[#0E2430] shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-4 text-sm md:text-base text-gray-600 leading-relaxed pr-8">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
