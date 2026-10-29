"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Container, Button, SweepLink } from "@/components/shared";

const governanceRules = [
  {
    id: "eligibility",
    title: "Eligibility",
    desc: "Only professionals meeting the engagement’s requirements proceed.",
  },
  {
    id: "authority",
    title: "Authority",
    desc: "Requester, approver, budget owner and acceptance authority can be explicit.",
  },
  {
    id: "contracts",
    title: "Contracts & change control",
    desc: "Approved templates, scope versions and change orders stay connected.",
  },
  {
    id: "payment",
    title: "Payment controls",
    desc: "Funding and release rules can follow milestone and approval state where supported.",
  },
  {
    id: "audit",
    title: "Audit-ready record",
    desc: "Key actions, versions and approvals can be exported as engagement evidence.",
  },
  {
    id: "exceptions",
    title: "Exceptions",
    desc: "Overrides are intentional, permissioned and recorded — never invisible shortcuts.",
  },
];

export default function EnterpriseGovernanceSection() {
  const [activeRule, setActiveRule] = useState(0);

  return (
    <section className="relative overflow-hidden bg-[#0A1922] text-white py-16 sm:py-20 lg:py-28">
      {/* Background Section image & ambient gradients */}
      <div className="absolute inset-0  pointer-events-none">
        <Image
          src="/images/home/Section.png"
          alt="Enterprise governance backdrop"
          fill
          className="object-cover object-center"
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-1/4 h-[500px] w-[500px] rounded-full bg-[#10D096]/10 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/3 h-[500px] w-[500px] rounded-full bg-[#0B6E69]/20 blur-[140px]"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading and 6 Policy Pillars */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-2.5 mb-3.5">
              <span className="w-5 h-0.5 bg-[#10D096] rounded-sm" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#10D096]">
                Enterprise governance
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl font-['Schibsted_Grotesk'] leading-[1.12]">
              Marketplace speed.<br />Enterprise control.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-300 leading-relaxed font-normal max-w-xl">
              Set the rules once. Every engagement that follows them is faster; every exception is visible.
            </p>

            {/* 6 Policy Pillars List */}
            <div className="mt-8 space-y-2.5 w-lg">
              {governanceRules.map((rule, idx) => {
                const isActive = activeRule === idx;
                return (
                  <button
                    key={rule.id}
                    type="button"
                    onClick={() => setActiveRule(idx)}
                    className={`w-full text-left p-4 rounded-2xl transition-all duration-200 border ${
                      isActive
                        ? "bg-[#0B6E69]/10 border-[#10D096]/50 shadow-md backdrop-blur-md"
                        : "bg-white/5 border-white/5 hover:bg-white/[0.08] hover:border-white/15"
                    }`}
                  >
                    <h4 className={`text-base font-bold font-['Schibsted_Grotesk'] ${isActive ? "text-[#10D096]" : "text-white"}`}>
                      {rule.title}
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                      {rule.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* CTAs matching Figma */}
            <div className="mt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full">
              <SweepLink
                href="/request-demo"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-950 shadow-md transition-all duration-300"
                fillClassName="bg-[#10D096]"
                hoverTextClassName="group-hover/sweep:text-[#0A1A24]"
              >
                <span>Request Enterprise Demo</span>
              </SweepLink>
              <SweepLink
                href="/procurement-pack"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-transparent px-6 py-3 text-sm font-semibold text-white hover:border-white/60 transition-all duration-300"
                fillClassName="bg-white/10"
                hoverTextClassName="group-hover/sweep:text-white"
              >
                <span>Request Procurement Pack</span>
              </SweepLink>
            </div>
          </div>

          {/* Right Column: Policy Profile Regulated Advisory Card matching Figma */}
          <div className="lg:col-span-6 flex justify-center ">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-lg rounded-3xl border border-white/20 bg-white text-gray-900 shadow-2xl overflow-hidden"
            >
              {/* Card Header */}
              <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-500">Policy profile</p>
                  <h3 className="text-lg font-bold text-gray-950 font-['Schibsted_Grotesk']">
                    Regulated advisory
                  </h3>
                </div>
                <span className="rounded-full border border-gray-300 px-2.5 py-1 text-xs font-medium text-gray-600">
                  Illustrative example
                </span>
              </div>

              {/* Required checks */}
              <div className="px-6 py-4 bg-gray-50 border-l-4 border-[#0B6E69] border-b border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-sm font-semibold text-gray-700 shrink-0">Required checks</span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-xs font-semibold text-[#0B6E69] border border-cyan-100">
                    Identity ✓
                  </span>
                  <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-xs font-semibold text-[#0B6E69] border border-cyan-100">
                    Credential ✓
                  </span>
                  <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-xs font-semibold text-[#0B6E69] border border-cyan-100">
                    Jurisdiction ✓
                  </span>
                  <span className="rounded-full bg-gray-200 px-2.5 py-0.5 text-xs font-semibold text-gray-700">
                    Insurance: required
                  </span>
                </div>
              </div>

              {/* Rows */}
              <div className="divide-y divide-gray-200 text-sm">
                <div className="px-6 py-3.5 flex items-start gap-4">
                  <span className="w-28 font-semibold text-gray-600 text-xs shrink-0">Contract</span>
                  <span className="text-gray-900 font-normal text-xs sm:text-sm">
                    Advisory Framework v4 · change orders require approval
                  </span>
                </div>

                <div className="px-6 py-3.5 flex items-start gap-4">
                  <span className="w-28 font-semibold text-gray-600 text-xs shrink-0">Approval</span>
                  <span className="text-gray-900 font-normal text-xs sm:text-sm">
                    Requester → VP → Legal · acceptance by budget owner
                  </span>
                </div>

                <div className="px-6 py-3.5 flex items-start gap-4">
                  <span className="w-28 font-semibold text-gray-600 text-xs shrink-0">Payment</span>
                  <span className="text-gray-900 font-normal text-xs sm:text-sm">
                    Milestone protection · release on acceptance
                  </span>
                </div>

                <div className="px-6 py-3.5 flex items-start gap-4">
                  <span className="w-28 font-semibold text-gray-600 text-xs shrink-0">Exceptions</span>
                  <span className="text-gray-900 font-normal text-xs sm:text-sm">
                    Legal review required · recorded with reason
                  </span>
                </div>

                <div className="px-6 py-3.5 flex items-start gap-4">
                  <span className="w-28 font-semibold text-gray-600 text-xs shrink-0">Record</span>
                  <span className="text-gray-900 font-normal text-xs sm:text-sm">
                    Approvals, versions and payment events exportable
                  </span>
                </div>
              </div>

              {/* Stats & Actions Footer */}
              <div className="px-6 py-5 bg-gray-50 border-t border-gray-200">
                <div className="flex items-center gap-8 mb-4">
                  <div>
                    <p className="text-2xl font-bold text-gray-950 font-['Schibsted_Grotesk']">128</p>
                    <p className="text-xs text-gray-500">Eligible professionals</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-950 font-['Schibsted_Grotesk']">43</p>
                    <p className="text-xs text-gray-500">Filtered by policy</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <SweepLink
                    href="/find-professionals"
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-full bg-[#0A1A24] px-4 py-2.5 text-xs font-semibold text-white shadow-sm"
                    fillClassName="bg-[#10D096]"
                    hoverTextClassName="group-hover/sweep:text-[#0A1A24]"
                  >
                    <span>View eligible professionals</span>
                  </SweepLink>
                  <SweepLink
                    href="/policy-engine"
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-full border border-gray-300 bg-white px-4 py-2.5 text-xs font-semibold text-gray-800 hover:bg-gray-100"
                    fillClassName="bg-gray-100"
                    hoverTextClassName="group-hover/sweep:text-gray-950"
                  >
                    <span>Why were 43 filtered?</span>
                  </SweepLink>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
