"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const governanceCards = [
  {
    title: "Approved Master Template Registry",
    description: "Standardized advisory terms verified for current regulatory jurisdiction.",
    badge: "Active • v2.4",
    variant: "success",
  },
  {
    title: "Signatory Authority & Delegation Matrix",
    description: "Dual signature confirmation for commitments exceeding $100k thresholds.",
    badge: "Enforced",
    variant: "success",
  },
  {
    title: "Policy Preflight Engine",
    description: "Automated checks on liability caps, payment terms, and IP assignment clauses.",
    badge: "Needs Review",
    variant: "warning",
  },
  {
    title: "Permanent Immutable Audit Trail",
    description: "Timestamped version hashes linking scope revisions directly to signed deliverables.",
    badge: "Verified",
    variant: "success",
  },
];

export default function ContractEnterpriseGovernance() {
  return (
    <section id="enterprise" className="w-full bg-[#121517] py-20 lg:py-24 text-white">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-[700px]">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-0.5 bg-emerald-300 rounded-full" />
              <span className="text-emerald-300 text-xs font-semibold font-mono uppercase tracking-wider">
                ENTERPRISE CONTRACT GOVERNANCE
              </span>
            </div>
            <h2 className="text-white text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
              Standardize the agreement<br />without losing{" "}
              <span className="text-emerald-200 font-serif font-normal italic">
                the engagement context.
              </span>
            </h2>
          </div>

          <p className="text-gray-400 text-base font-normal leading-7 max-w-[500px]">
            Connect approved template structures, signature authority, multi-stage
            approvals, and change control so commitments are simple to audit
            across divisions.
          </p>
        </div>

        {/* 2-Column Grid */}
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
           <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative w-full h-[360px] sm:h-[420px] rounded-3xl overflow-hidden shadow-[0px_30px_60px_0px_rgba(0,0,0,0.50)] outline outline-1 outline-offset-[-1px] outline-slate-800 bg-neutral-900">
              <Image
                src="/images/contract-controls/image (8).png"
                alt="Executive board governance and legal sign-off meeting"
                fill
                className="object-cover"
              />

              {/* Bottom Pill Overlay */}
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-neutral-900/95 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-slate-800 backdrop-blur-md flex items-center justify-between">
                <div>
                  <div className="text-white text-xs font-bold leading-5">
                    Executive &amp; Legal Sign-Off
                  </div>
                  <div className="text-gray-400 text-xs font-normal">
                    Sacramento • London HQ Hub
                  </div>
                </div>

                <span className="px-2 py-0.5 bg-slate-200 rounded-md outline outline-1 outline-offset-[-1px] outline-slate-300 text-teal-800 text-xs font-semibold font-mono">
                  Governed
                </span>
              </div>
            </div>
          </motion.div>
          
          {/* Left Column: 4 Governance Capability Cards */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            {governanceCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="p-5 sm:p-6 bg-gray-900/90 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex items-center justify-between gap-4 hover:bg-gray-900 transition-colors"
              >
                <div>
                  <h3 className="text-white text-base font-semibold leading-6 mb-1">
                    {card.title}
                  </h3>
                  <p className="text-gray-400 text-sm font-normal leading-5">
                    {card.description}
                  </p>
                </div>

                <div className="flex-shrink-0">
                  <span
                    className={`text-xs font-semibold font-mono px-2.5 py-1 rounded-md outline outline-1 outline-offset-[-1px] ${
                      card.variant === "warning"
                        ? "bg-amber-400/10 text-amber-300 outline-amber-400/30"
                        : "bg-gray-800 text-emerald-300 outline-teal-900"
                    }`}
                  >
                    {card.badge}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Boardroom Meeting Image Card */}
         

        </div>

      </div>
    </section>
  );
}
