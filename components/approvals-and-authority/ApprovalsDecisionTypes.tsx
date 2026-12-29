"use client";

import React from "react";
import { motion } from "framer-motion";

const DECISION_TYPES = [
  {
    decision: "Contract",
    reviewed: "A proposed agreement or revision",
    doesNotDo: "Sign or carry out the contract",
  },
  {
    decision: "Scope or statement of work",
    reviewed: "The defined scope, or a change to it",
    doesNotDo: "Change the scope while approval is pending",
  },
  {
    decision: "Milestone or deliverable",
    reviewed: "A specific submission, against its criteria",
    doesNotDo: "Count as acceptance by itself",
  },
  {
    decision: "Exception",
    reviewed: "A separate, authorized departure from a rule",
    doesNotDo: "Create an informal way around the rules",
  },
  {
    decision: "Commercial or payment",
    reviewed: "A spending or payment decision, where it’s separately permitted",
    doesNotDo: "Follow from having authority over scope",
  },
];

export default function ApprovalsDecisionTypes() {
  return (
    <section className="w-full bg-[#F5F5F2] pb-16 lg:pb-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
            Decision types and their limits
          </h2>
          <p className="mt-[14px] max-w-[760px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
            Having authority over one type doesn’t give you authority over
            another.
          </p>
        </motion.div>

        <div className="mt-[40px] w-full">
          {/* Desktop Header */}
          <div className="hidden md:grid md:grid-cols-[290px_1fr_1fr] pb-[14px]">
            <div className="pr-9 text-[16px] font-semibold leading-[27px] text-[#4B5763]">
              Decision
            </div>
            <div className="pr-9 text-[16px] font-semibold leading-[27px] text-[#4B5763]">
              What is reviewed
            </div>
            <div className="pr-9 text-[16px] font-semibold leading-[27px] text-[#4B5763]">
              What it doesn’t do
            </div>
          </div>

          {/* Rows */}
          <div>
            {DECISION_TYPES.map((row) => (
              <div
                key={row.decision}
                className="border-t-[0.8px] border-[#C6CCC7] py-[22px] grid grid-cols-1 md:grid-cols-[290px_1fr_1fr] gap-2 md:gap-0 items-baseline"
              >
                <div className="md:pr-9 text-[21px] font-bold leading-[28px] text-[#14202B]">
                  {row.decision}
                </div>
                <div className="md:pr-9 text-[17.5px] font-normal leading-[27px] text-[#2F3E4A]">
                  {row.reviewed}
                </div>
                <div className="md:pr-9 text-[17.5px] font-normal leading-[27px] text-[#2F3E4A]">
                  {row.doesNotDo}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
