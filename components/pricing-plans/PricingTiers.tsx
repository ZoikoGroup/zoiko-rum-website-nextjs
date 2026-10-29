"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function PricingTiers() {
  const [activeTab, setActiveTab] = useState<"buyers" | "professionals" | "enterprise">("buyers");

  return (
    <section className="relative w-full bg-[#F3F4F0] text-[#0D1C27] px-6 sm:px-10 lg:px-16 xl:px-20 pt-14 pb-24 lg:pt-16 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto">
        {/* Floating Segmented Filter Tabs */}
        <div className="flex justify-center mb-12 sm:mb-16">
          <div className="bg-white rounded-full p-1.5 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-black/[0.04] inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => setActiveTab("buyers")}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "buyers"
                  ? "bg-[#10212B] text-white shadow-sm"
                  : "text-[#5A6A78] hover:text-[#10212B]"
              }`}
            >
              For buyers
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("professionals")}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "professionals"
                  ? "bg-[#10212B] text-white shadow-sm"
                  : "text-[#5A6A78] hover:text-[#10212B]"
              }`}
            >
              For professionals & firms
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("enterprise")}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "enterprise"
                  ? "bg-[#10212B] text-white shadow-sm"
                  : "text-[#5A6A78] hover:text-[#10212B]"
              }`}
            >
              For enterprise
            </button>
          </div>
        </div>

        {/* Section Heading & Subtitle */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0D1C27] tracking-tight mb-3">
            Choose the right way to engage.
          </h2>
          <p className="text-[#5A6A78] text-base sm:text-lg max-w-2xl leading-relaxed">
            Start with one engagement or equip your organization with governed professional sourcing at scale.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8 items-stretch">
          {/* Card 1: Essentials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-[28px] p-8 sm:p-9 border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between"
          >
            <div>
              {/* Category Tag */}
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0B6657] mb-3">
                FOR EVERY PROFESSIONAL ENGAGEMENT
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-[#0D1C27] mb-4">
                Essentials
              </h3>

              {/* Price Line */}
              <div className="flex items-baseline mb-2">
                <span className="text-4xl sm:text-5xl font-bold text-[#0D1C27] tracking-tight">
                  $0
                </span>
                <span className="text-sm text-[#667683] ml-2 font-normal">
                  / month
                </span>
              </div>

              {/* Fee Note */}
              <div className="text-[13px] text-[#334155] font-medium mb-5">
                + 5% of eligible professional fees{" "}
                <Link
                  href="#how-fees-work"
                  className="text-[#0B6657] underline underline-offset-2 hover:text-[#084b40] font-semibold"
                >
                  How fees work
                </Link>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed mb-8 min-h-[56px]">
                Create an account at no monthly cost. Browse professionals,
                establish written terms, and pay a clear platform fee when an
                eligible engagement is funded.
              </p>

              {/* CTA Button */}
              <Link
                href="/find-professionals"
                className="w-full inline-flex items-center justify-center py-3.5 px-5 rounded-full bg-[#0B6657] text-white font-semibold text-sm hover:bg-[#084d42] transition-colors text-center shadow-sm"
              >
                Start Free
              </Link>

              {/* Feature Checklist */}
              <ul className="space-y-3.5 mt-8 text-[13px] text-[#2C3E4D]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#10D096] shrink-0 stroke-[2.5]" />
                  <span>Discovery, shortlists and proposals</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#10D096] shrink-0 stroke-[2.5]" />
                  <span>Eligibility checks</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#10D096] shrink-0 stroke-[2.5]" />
                  <span>Contract before-work begins</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#10D096] shrink-0 stroke-[2.5]" />
                  <span>Dispute intake and engagement record</span>
                </li>
              </ul>
            </div>

            {/* Footer Note */}
            <div className="pt-6 mt-8 border-t border-gray-100 text-[11px] sm:text-xs text-[#8293A0] leading-relaxed">
              For individuals and occasional buyers. No monthly subscription.
            </div>
          </motion.div>

          {/* Card 2: Business */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-white rounded-[28px] p-8 sm:p-9 border-2 border-[#549E90] shadow-[0_8px_30px_rgba(84,158,144,0.12)] flex flex-col justify-between relative"
          >
            <div>
              {/* Category Tag */}
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0B6657] mb-3">
                FOR TEAMS THAT NEED CONTROL
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-[#0D1C27] mb-4">
                Business
              </h3>

              {/* Price Line */}
              <div className="flex items-baseline mb-2">
                <span className="text-4xl sm:text-5xl font-bold text-[#0D1C27] tracking-tight">
                  $199
                </span>
                <span className="text-xs sm:text-sm text-[#667683] ml-2 font-normal">
                  / organization / month
                </span>
              </div>

              {/* Fee Note */}
              <div className="text-[13px] text-[#334155] font-medium mb-5">
                + 3% of eligible professional fees{" "}
                <Link
                  href="#how-fees-work"
                  className="text-[#0B6657] underline underline-offset-2 hover:text-[#084b40] font-semibold"
                >
                  How fees work
                </Link>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-[13px] text-[#5A6A78] leading-relaxed mb-8 min-h-[56px]">
                Bring multiple stakeholders into one governed workflow, route
                approvals, manage budgets, and consolidate engagement records.
              </p>

              {/* CTA Button */}
              <Link
                href="/request-demo"
                className="w-full inline-flex items-center justify-center py-3.5 px-5 rounded-full bg-[#10212B] text-white font-semibold text-sm hover:bg-[#1A313F] transition-colors text-center shadow-sm"
              >
                Choose Business
              </Link>

              {/* Feature Checklist */}
              <ul className="space-y-3.5 mt-8 text-[13px] text-[#2C3E4D]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#10D096] shrink-0 stroke-[2.5]" />
                  <span>Everything in Essentials</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#10D096] shrink-0 stroke-[2.5]" />
                  <span>Shared workspaces and team roles</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#10D096] shrink-0 stroke-[2.5]" />
                  <span>Approvals and budgets</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#10D096] shrink-0 stroke-[2.5]" />
                  <span>Reports and consolidated invoices</span>
                </li>
              </ul>
            </div>

            {/* Footer Note */}
            <div className="pt-6 mt-8 border-t border-gray-100 text-[11px] sm:text-xs text-[#8293A0] leading-relaxed">
              For growing organizations. Currency, tax, renewal and cancellation terms shown before purchase.
            </div>
          </motion.div>

          {/* Card 3: Enterprise */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-[#0E2430] rounded-[28px] p-8 sm:p-9 border border-[#1E3B4C] shadow-[0_12px_36px_rgba(14,36,48,0.35)] flex flex-col justify-between text-white"
          >
            <div>
              {/* Category Tag */}
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#63D6A6] mb-3">
                FOR PROCUREMENT-LED ORGANIZATIONS
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white mb-4">
                Enterprise
              </h3>

              {/* Price Line */}
              <div className="mb-2">
                <div className="text-3xl sm:text-[34px] font-bold text-white tracking-tight leading-[1.1]">
                  Custom<br />agreement
                </div>
                <div className="text-xs sm:text-[13px] text-[#8EA0AE] mt-1.5 font-normal">
                  Negotiated rate and minimums
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-[13px] text-[#8EA0AE] leading-relaxed mb-8 min-h-[56px] mt-4">
                Build an approved professional engagement program around your
                policies, purchasing model, security requirements, and
                reporting obligations.
              </p>

              {/* CTA Button */}
              <Link
                href="/request-demo"
                className="w-full inline-flex items-center justify-center py-3.5 px-5 rounded-full bg-[#63D6A6] text-[#0E2430] font-bold text-sm hover:bg-[#52C595] transition-colors text-center shadow-md"
              >
                Talk to Enterprise Sales
              </Link>

              {/* Feature Checklist */}
              <ul className="space-y-3.5 mt-8 text-[13px] text-white">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#63D6A6] shrink-0 stroke-[2.5]" />
                  <span>All core safety and contract controls</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#63D6A6] shrink-0 stroke-[2.5]" />
                  <span>Approval policies and custom roles</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#63D6A6] shrink-0 stroke-[2.5]" />
                  <span>SSO / SCIM where available</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#63D6A6] shrink-0 stroke-[2.5]" />
                  <span>Procurement and account governance</span>
                </li>
              </ul>
            </div>

            {/* Footer Note */}
            <div className="pt-6 mt-8 border-t border-[#1C3343] text-[11px] sm:text-xs text-[#718796] leading-relaxed">
              Custom SLA, implementation and volume quote.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
