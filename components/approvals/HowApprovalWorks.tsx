"use client";

import React, { useState } from "react";

export default function HowApprovalWorks() {
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      id: 1,
      title: "Trigger",
      description: "A governed decision becomes necessary.",
      systemResponsibility:
        "RECEIVE A REQUIREMENT FROM POLICY, CONTRACT/CHANGE, MILESTONE, PAYMENT DEPENDENCY, EXCEPTION OR AUTHORIZED MANUAL ACTION.",
    },
    {
      id: 2,
      title: "Route",
      description: "Resolve the people or roles with authority to decide.",
      systemResponsibility:
        "DERIVE THE APPROVAL PLAN FROM GOVERNING POLICY PROFILES, ACTIVE DELEGATIONS, AND THRESHOLD RULES.",
    },
    {
      id: 3,
      title: "Decide",
      description: "Give each approver the right context and actions.",
      systemResponsibility:
        "PRESENT RELEVANT VERSION CONTEXT, EVIDENCE, AND PERMISSIONED DECISION ACTIONS TO AUTHORIZED APPROVERS.",
    },
    {
      id: 4,
      title: "Resolve",
      description: "Complete, block, re-route, escalate or reapprove.",
      systemResponsibility:
        "EVALUATE STEP COMPLETION CONDITIONS, DETECT STALE TARGETS, AND TRIGGER ESCALATION OR RE-PLAN RULES.",
    },
    {
      id: 5,
      title: "Record",
      description: "Keep the decision connected to the engagement.",
      systemResponsibility:
        "STORE AN IMMUTABLE AUDIT TRAIL OF DECISIONS, REASONS, AND TIMESTAMPED ROUTING EVENTS WITH EXACT VERSION REFS.",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Top Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                HOW IT WORKS
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
              Trigger. Route. Decide. Resolve.{" "}
              <span className="text-[#0A6660] font-semibold block sm:inline">
                Record.
              </span>
            </h1>
          </div>

          {/* Subtitle Note */}
          <p className="text-[#555555] text-xs sm:text-sm max-w-xs leading-relaxed md:text-right">
            Select a step to see what the system is responsible for.
          </p>
        </div>

        {/* 5 Cards Step Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 w-full">
          {steps.map((step) => {
            const isActive = activeStep === step.id;

            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`relative rounded-3xl p-6 sm:p-8 text-left transition-all duration-300 flex flex-col justify-between border shadow-sm cursor-pointer min-h-[380px] ${
                  isActive
                    ? "bg-[#0A6660] text-white border-[#0A6660] shadow-md scale-[1.02]"
                    : "bg-white text-[#1A1A1A] border-[#E6E2D8] hover:border-[#0A6660]/40"
                }`}
              >
                {/* Top Number */}
                <span
                  className={`text-6xl font-semibold tracking-tighter leading-none mb-6 ${
                    isActive ? "text-white/40" : "text-[#E2DDD3]"
                  }`}
                >
                  {step.id}
                </span>

                {/* Main Step Info */}
                <div className="flex flex-col gap-2 mb-auto">
                  <h3
                    className={`text-xl font-semibold tracking-tight ${
                      isActive ? "text-white" : "text-[#1A1A1A]"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed ${
                      isActive ? "text-white/90" : "text-[#555555]"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>

                {/* System Responsibility Details */}
                <div
                  className={`pt-6 mt-6 border-t flex flex-col gap-2 ${
                    isActive ? "border-white/20" : "border-[#F2EFE9]"
                  }`}
                >
                  <span
                    className={`font-mono text-[9px] tracking-widest uppercase ${
                      isActive ? "text-white/70" : "text-[#777777]"
                    }`}
                  >
                    SYSTEM RESPONSIBILITY
                  </span>
                  <p
                    className={`font-mono text-[10px] leading-relaxed uppercase tracking-wider ${
                      isActive ? "text-white/90" : "text-[#777777]"
                    }`}
                  >
                    {step.systemResponsibility}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
