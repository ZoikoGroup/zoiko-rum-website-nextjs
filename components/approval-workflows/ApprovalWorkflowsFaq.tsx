"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What are ZoikoRum Approval Workflows?",
    answer:
      "They are the governed decision-routing layer within Contracts & Controls. They route required professional-services decisions to authorized approvers and keep the resulting decisions connected to the permanent engagement record.",
  },
  {
    question: "What does “multi-level approval” mean?",
    answer:
      "Multi-level approval means that decisions can pass through structured sequential stages, parallel dual-authority quorums, or tiered escalation levels based on contract value, legal complexity, or financial risk. For instance, a high-value amendment may require sequential procurement validation followed by a simultaneous quorum of both the department budget owner and corporate legal counsel.",
  },
  {
    question: "Can approvals be tied to contracts and SOWs?",
    answer:
      "Yes. Approvals are cryptographically anchored to an exact document version digest (SHA-256 hash). If a contractor or stakeholder introduces any material edit or redline after an approval is recorded, the prior approval is immediately marked superseded and the workflow automatically re-routes the amended version.",
  },
  {
    question: "Can ZoikoRum approve payments automatically?",
    answer:
      "No. ZoikoRum strictly separates business approval decisions from money movement. Approval Workflows captures and records the authorized business consensus for milestone acceptance or change sign-off. Downstream banking rails and Payment Protection escrow releases only execute once all mandatory human approvals and evidence criteria have been verified.",
  },
  {
    question: "What happens if an approver is unavailable?",
    answer:
      "Unavailability is handled through governed, time-bounded delegation or SLA-triggered escalation. An approver can pre-assign an eligible delegate who possesses the required authority scope and compliance credentials. If an approver goes silent past their SLA, the system escalates along the predefined escalation matrix to an authorized peer. The system never performs silent auto-approvals.",
  },
];

export default function ApprovalWorkflowsFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-24 border-t border-b border-stone-300">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column (5 cols): Typography + Image */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-4 h-px bg-teal-800" />
              <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
                QUESTIONS &amp; DETAILS
              </span>
            </div>

            <div className="flex flex-col gap-[0.32px]">
              <div className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[51.56px]">
                Approval <br />
                Workflows,
              </div>
              <div className="text-gray-900 text-4xl sm:text-5xl font-normal font-['Instrument_Serif'] leading-[51.56px]">
                answered.
              </div>
            </div>

            {/* Photo Card */}
            <div className="relative w-full sm:w-96 h-64 sm:h-72 bg-stone-300 rounded-2xl overflow-hidden mt-8">
              <Image
                src="/images/approval-workflows/image (22).png"
                alt="Corporate Advisory Governance"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 384px"
              />
              <div className="absolute left-3 bottom-3 px-2 pt-1 pb-[5px] bg-white/90 rounded-md shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)] backdrop-blur-xs flex items-center">
                <span className="text-gray-900 text-xs font-normal font-['Geist_Mono'] leading-4">
                  Corporate Advisory Governance
                </span>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Accordion List */}
          <div className="lg:col-span-7 divide-y divide-stone-300 border-t border-b border-stone-300">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div key={idx} className="py-4.5 transition-colors">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-gray-900 text-base sm:text-lg font-semibold font-['Geist'] leading-7 group-hover:text-teal-800 transition-colors">
                      {faq.question}
                    </span>
                    <div
                      className={`size-8 rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-slate-200 text-teal-800"
                          : "bg-white text-gray-900 group-hover:border-stone-400"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="size-4" />
                      ) : (
                        <Plus className="size-4" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="pt-3 pb-2 text-gray-600 text-base font-normal font-['Geist'] leading-6 pr-6 animate-in fade-in duration-200">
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

