"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const STATUS_ROWS = [
  {
    status: "Delivery",
    question: "Has the work been handed over?",
    dontAssume: "That anyone has checked it",
  },
  {
    status: "Acceptance",
    question: "Does it meet the agreed criteria?",
    dontAssume: "That a payment has been made or released",
  },
  {
    status: "Approval",
    question: "Did someone with the right authority decide?",
    dontAssume: "That every buyer can approve",
  },
  {
    status: "Payment",
    question: "What does the payment system show?",
    dontAssume: "That it follows automatically from acceptance",
  },
];

export default function MilestonesStatusSeparation() {
  return (
    <section className="w-full bg-[#F5F5F2] pt-16 lg:pt-[96px] pb-[88px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
            Submitted, accepted and paid are different things
          </h2>
          <p className="mt-[14px] max-w-[760px] text-lg sm:text-[21px] font-normal leading-[1.52] lg:leading-[32px] text-[#4B5763]">
            “Complete” can mean any of them. Ask which one before you act on
            it.
          </p>
        </motion.div>

        <div className="mt-[40px] w-full">
          {/* Desktop Table Header */}
          <div className="hidden md:grid md:grid-cols-[220px_1fr_1fr] pb-[14px]">
            <div className="pr-9 text-[16px] font-semibold leading-[27px] text-[#4B5763]">
              Status
            </div>
            <div className="pr-9 text-[16px] font-semibold leading-[27px] text-[#4B5763]">
              The question
            </div>
            <div className="pr-9 text-[16px] font-semibold leading-[27px] text-[#4B5763]">
              Don’t assume
            </div>
          </div>

          {/* Rows */}
          <div>
            {STATUS_ROWS.map((row) => (
              <div
                key={row.status}
                className="border-t-[0.8px] border-[#C6CCC7] py-[22px] grid grid-cols-1 md:grid-cols-[220px_1fr_1fr] gap-2 md:gap-0 items-baseline"
              >
                <div className="md:pr-9 text-[21px] font-bold leading-[28px] text-[#14202B]">
                  {row.status}
                </div>
                <div className="md:pr-9 text-[17.5px] font-normal leading-[27px] text-[#2F3E4A]">
                  {row.question}
                </div>
                <div className="md:pr-9 text-[17.5px] font-normal leading-[27px] text-[#2F3E4A]">
                  {row.dontAssume}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notice Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-[32px] bg-[#FBF5E8] border-[0.8px] border-[#D9BE86] rounded-[20px] px-6 sm:px-[30px] py-[26px] flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <p className="text-[18px] leading-[28px] text-[#2F3E4A]">
            <strong className="font-bold">
              Acceptance and payment are separate.
            </strong>{" "}
            Review your engagement terms and payment status before taking
            further action.
          </p>

          <Link
            href="/escrow-protection"
            className="inline-flex items-center justify-center min-h-[48px] px-[23px] rounded-[28px] bg-[#0B6E69] border-[0.8px] border-transparent text-white text-[16.3px] font-semibold leading-[22px] shrink-0 self-start md:self-center transition-colors duration-200 hover:bg-[#095a56]"
          >
            Payment Protection
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
