"use client";

import React from "react";
import { motion } from "framer-motion";

const APPROVAL_STEPS = [
  {
    title: "Submit the request",
    description:
      "Name the decision needed, the exact version it applies to, and the evidence.",
  },
  {
    title: "Check authority",
    description:
      "Confirm the reviewer’s role, scope and limits, and any delegation or conflict.",
  },
  {
    title: "Review the version",
    description:
      "Look at the current agreement, scope or submission. If it has changed, start the review again.",
  },
  {
    title: "Decide",
    description:
      "Choose an outcome and give a reason. Nothing is chosen in advance.",
  },
  {
    title: "Record it",
    description:
      "Keep the outcome with its version, reviewer, reason and time.",
  },
];

const OUTCOMES = [
  {
    term: "Approved",
    description: "The decision applies to that version only.",
  },
  {
    term: "Changes requested",
    description: "A new version comes back for a fresh review.",
  },
  {
    term: "Declined",
    description: "The request stops, with the reason recorded.",
  },
  {
    term: "Withdrawn",
    description: "The request is taken back before a decision.",
  },
  {
    term: "Expired",
    description: "The time to decide has passed.",
  },
  {
    term: "Superseded",
    description: "A newer version has replaced it.",
  },
];

export default function ApprovalsHowItWorks() {
  return (
    <section
      id="how-approvals-work"
      className="w-full bg-[#F5F5F2] py-16 lg:py-[96px] scroll-mt-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_500px] gap-12 lg:gap-[80px] items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
              How approvals work
            </h2>
            <p className="mt-[14px] max-w-[680px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
              An example to plan with. Your agreement and rules set the real
              order.
            </p>

            <ol className="mt-[28px] w-full">
              {APPROVAL_STEPS.map((step) => (
                <li
                  key={step.title}
                  className="border-t-[0.8px] border-[#C6CCC7] py-[18px] pl-6 sm:pl-[56px]"
                >
                  <h3 className="text-[22px] font-bold leading-[30px] tracking-[-0.22px] text-[#14202B]">
                    {step.title}
                  </h3>
                  <p className="mt-[3px] text-[17px] font-normal leading-[27px] text-[#4B5763]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* Right Sidebar Card */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="bg-white border-[0.8px] border-[#D9DDD8] rounded-[24px] px-7 sm:px-[36px] py-[34px] shadow-[0_16px_20px_rgba(20,32,43,0.07)]"
          >
            <h3 className="text-[25px] font-bold leading-[32px] tracking-[-0.25px] text-[#14202B]">
              Approval isn’t the only outcome
            </h3>

            <dl className="mt-[16px]">
              {OUTCOMES.map((outcome) => (
                <div
                  key={outcome.term}
                  className="border-t-[0.8px] border-[#D9DDD8] py-[13px]"
                >
                  <dt className="text-[18px] font-bold leading-[26px] text-[#14202B]">
                    {outcome.term}
                  </dt>
                  <dd className="text-[16.5px] font-normal leading-[25px] text-[#4B5763]">
                    {outcome.description}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-[12px] bg-[#F5F5F2] rounded-[14px] px-[18px] py-[16px]">
              <p className="text-[16.5px] font-normal leading-[26px] text-[#14202B]">
                With several reviewers, one approval may not be the final one.
                Agree the order, and how many people must approve, before you
                start.
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
