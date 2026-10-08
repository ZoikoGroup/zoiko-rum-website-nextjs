"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface MilestoneItem {
  id: string;
  tag: string;
  title: string;
  acceptedBy: string;
  status: string;
  evidence: string;
  criteria: string;
}

const milestoneData: MilestoneItem[] = [
  {
    id: "m1",
    tag: "M1",
    title: "Controls Review & Audit Baseline",
    acceptedBy: "Accepted by: VP Finance • Weeks 1–3",
    status: "Completed",
    evidence: "Controls assessment memo and audit log verification",
    criteria: "All in-scope financial flows mapped with gap classification",
  },
  {
    id: "m2",
    tag: "M2",
    title: "Remediation Plan & Owner Assignment",
    acceptedBy: "Accepted by: VP Finance • Weeks 4–5",
    status: "In Progress",
    evidence: "Assigned mitigation matrix with verified governance sign-offs",
    criteria: "100% of critical vulnerabilities addressed by accountable leads",
  },
  {
    id: "m3",
    tag: "M3",
    title: "FP&A Financial Model Rebuild",
    acceptedBy: "Accepted by: Head of FP&A • Weeks 6–10",
    status: "Scheduled",
    evidence: "Fully consolidated 3-statement financial model and assumptions ledger",
    criteria: "Audit validation passed across multi-entity currency models",
  },
  {
    id: "m4",
    tag: "M4",
    title: "Team Handover & Governance Training",
    acceptedBy: "Accepted by: VP Finance • Weeks 11–12",
    status: "Scheduled",
    evidence: "Completed training session recordings and signed operations SOP",
    criteria: "Operational sign-off by all internal department owners",
  },
];

export default function ContractMilestonesOperate() {
  const [selectedMilestone, setSelectedMilestone] = useState<string>("m1");

  return (
    <section className="w-full bg-white border-t border-b border-stone-300 py-20 lg:py-24 text-gray-900">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-[700px]">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-0.5 bg-teal-800 rounded-full" />
              <span className="text-teal-800 text-xs font-semibold font-mono uppercase tracking-wider">
                SCOPE, DELIVERABLES &amp; MILESTONES
              </span>
            </div>
            <h2 className="text-gray-900 text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
              Milestones you can{" "}
              <span className="text-teal-800 font-serif font-normal italic">
                actually operate.
              </span>
            </h2>
          </div>

          <p className="text-gray-600 text-base font-normal leading-7 max-w-[500px]">
            Included work, exclusions, deliverables, and acceptance criteria are
            structured records — not buried in pages of narrative prose.
          </p>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Image + Operational Boundary Card */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="relative w-full h-[280px] sm:h-[320px] rounded-3xl overflow-hidden shadow-sm outline outline-1 outline-offset-[-1px] outline-stone-300 bg-stone-200">
              <Image
                src="/images/contract-controls/image (9).png"
                alt="Operational delivery planning at milestone wall"
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6 bg-stone-100 rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-300">
              <div className="text-teal-800 text-xs font-semibold font-mono uppercase tracking-wide mb-2">
                OPERATIONAL DELIVERY BOUNDARY
              </div>
              <p className="text-gray-800 text-sm font-normal leading-6">
                Milestones are defined in the contract as agreed criteria. Delivery
                evidence submission, verification, and payment releases execute
                smoothly through Payment Protection.
              </p>
            </div>
          </div>

          {/* Right Column: 4 Milestones Accordion / Stack */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            {milestoneData.map((m) => {
              const isSelected = selectedMilestone === m.id;

              return (
                <div
                  key={m.id}
                  onClick={() => setSelectedMilestone(m.id)}
                  className={`cursor-pointer transition-all rounded-xl p-5 sm:p-6 ${
                    isSelected
                      ? "bg-white shadow-sm outline outline-1 outline-offset-[-1px] outline-teal-800"
                      : "bg-stone-100 outline outline-1 outline-offset-[-1px] outline-stone-300 hover:bg-stone-200/70"
                  }`}
                >
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="size-8 rounded-2xl bg-slate-200 outline outline-1 outline-offset-[-1px] outline-slate-300 flex items-center justify-center text-teal-800 text-xs font-semibold font-mono flex-shrink-0">
                        {m.tag}
                      </div>
                      <div>
                        <h3 className="text-gray-900 text-base font-bold leading-6">
                          {m.title}
                        </h3>
                        <p className="text-gray-600 text-xs font-normal leading-5">
                          {m.acceptedBy}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-normal font-mono px-2.5 py-1 rounded-md ${
                          m.status === "Completed"
                            ? "bg-stone-200 text-gray-700"
                            : m.status === "In Progress"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-stone-200 text-gray-600"
                        }`}
                      >
                        {m.status}
                      </span>
                    </div>
                  </div>

                  {/* Expanded Evidence & Acceptance Details */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="pt-4 mt-4 border-t border-stone-200 overflow-hidden"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <div className="text-slate-500 text-xs font-normal font-mono uppercase tracking-wider mb-1">
                              DELIVERABLE EVIDENCE
                            </div>
                            <div className="text-gray-900 text-sm font-bold leading-5">
                              {m.evidence}
                            </div>
                          </div>
                          <div>
                            <div className="text-slate-500 text-xs font-normal font-mono uppercase tracking-wider mb-1">
                              ACCEPTANCE CRITERIA
                            </div>
                            <div className="text-gray-900 text-sm font-bold leading-5">
                              {m.criteria}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
