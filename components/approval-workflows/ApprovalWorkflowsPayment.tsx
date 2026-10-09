"use client";

import React from "react";
import Image from "next/image";

const paymentCards = [
  {
    title: "Milestone Acceptance",
    col1Label: "APPROVAL WORKFLOWS",
    col1Text: "Routes deliverable acceptance to designated technical stakeholder.",
    col2Label: "ENGAGEMENT STATE",
    col2Text: "Marks milestone status as delivered and verified.",
  },
  {
    title: "Release Prerequisite",
    col1Label: "APPROVAL WORKFLOWS",
    col1Text: "Ensures 2-party sign-off on invoice before payment triggers.",
    col2Label: "PAYMENT PROTECTION",
    col2Text: "Validates escrow balance and authorizes release sequence.",
  },
  {
    title: "Active Disputes",
    col1Label: "APPROVAL WORKFLOWS",
    col1Text: "Immediately freezes pending approvals and flags audit team.",
    col2Label: "PAYMENT PROTECTION",
    col2Text: "Enforces escrow hold until neutral resolution concludes.",
  },
  {
    title: "Refund / Cancellation",
    col1Label: "APPROVAL WORKFLOWS",
    col1Text: "Captures mutual termination concurrence from buyer & seller.",
    col2Label: "PAYMENT PROTECTION",
    col2Text: "Disburses remaining funds according to termination terms.",
  },
];

export default function ApprovalWorkflowsPayment() {
  return (
    <section className="w-full bg-white py-24 border-t border-b border-stone-300">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
        {/* Section Header */}
        <div className="flex flex-col gap-4 pb-2">
          <div className="flex items-center gap-2.5">
            <div className="w-4 h-px bg-teal-800" />
            <span className="text-teal-800 text-xs font-normal font-['Geist_Mono'] uppercase leading-5 tracking-widest">
              MILESTONES, ACCEPTANCE &amp; PAYMENT
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-semibold font-['Geist'] leading-[51.56px] tracking-tight">
                A decision,
                <span className="font-['Instrument_Serif'] font-normal italic">
                  not money movement.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-base font-normal font-['Geist'] leading-6 pb-[0.63px]">
                Approval Workflows verifies organizational consensus. Payment Protection
                executes the financial hold and release.
              </p>
            </div>
          </div>
        </div>

        {/* Top Feature Banner Card with Photo */}
        <div className="p-6 bg-white rounded-[20px] outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col md:flex-row items-center gap-6">
          <div className="relative w-full md:w-60 h-36 bg-stone-300 rounded-2xl overflow-hidden shrink-0">
            <Image
              src="/images/approval-workflows/image (15).png"
              alt="Milestones, Acceptance & Payment"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 240px"
            />
          </div>

          <div className="flex-1">
            <p className="text-gray-900 text-base font-normal font-['Geist'] leading-6">
              Approval Workflows captures authorized business acceptance.{" "}
              <span className="font-semibold">Payment Protection remains the sole owner</span> of
              escrow holds, releases, banking settlement, provider disbursement, and dispute resolution.
            </p>
          </div>
        </div>

        {/* 4 Checkpoint Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {paymentCards.map((card, idx) => (
            <div
              key={idx}
              className="p-5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-start items-start gap-2"
            >
              <div className="text-gray-900 text-base font-semibold font-['Geist'] leading-7">
                {card.title}
              </div>

              {/* Block 1 */}
              <div className="flex flex-col gap-0.5">
                <div className="text-zinc-500 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                  {card.col1Label}
                </div>
                <div className="text-gray-800 text-sm font-normal font-['Geist'] leading-5">
                  {card.col1Text}
                </div>
              </div>

              {/* Block 2 */}
              <div className="flex flex-col gap-0.5 pt-1">
                <div className="text-zinc-500 text-[10px] font-normal font-['Geist_Mono'] uppercase leading-4 tracking-wide">
                  {card.col2Label}
                </div>
                <div className="text-gray-800 text-sm font-normal font-['Geist'] leading-5">
                  {card.col2Text}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

