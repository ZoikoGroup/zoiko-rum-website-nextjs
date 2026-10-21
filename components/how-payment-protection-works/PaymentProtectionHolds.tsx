"use client";

import React, { useState } from "react";

const SCENARIOS = [
  {
    id: "dispute",
    number: "01",
    title: "Dispute open",
    bannerText:
      "A dispute affects this milestone. Release is paused until the authoritative process resolves.",
    bannerStyle: "bg-[#FBF7F1] border-amber-200/60 text-[#92400E]",
    impact: "RELEASE AND PAYOUT BLOCKED OR DELAYED.",
    ownerRoute: "DISPUTE RESOLUTION",
    requiredBehavior:
      "SHOW SOURCE-BACKED STATUS; NEVER ASSIGN FAULT OR SILENTLY RELEASE.",
    resumption:
      "Revalidate payment and engagement state before enabling a previously blocked action.",
  },
  {
    id: "provider",
    number: "02",
    title: "Provider unavailable",
    bannerText:
      "Payment provider connection is currently unreachable. States remain pending until synchronized.",
    bannerStyle: "bg-gray-100 border-gray-200 text-gray-700",
    impact: "STATUS VERIFICATION PAUSED; NO Payouts EXECUTED.",
    ownerRoute: "GATEWAY SYNCHRONIZATION",
    requiredBehavior: "RETAIN PENDING STATE; DO NOT ASSUME SUCCESS OR FAILURE.",
    resumption:
      "Automatic retry and re-sync upon provider connection recovery.",
  },
  {
    id: "callback",
    number: "03",
    title: "Callback delayed",
    bannerText:
      "Webhook or asynchronous callback has not yet arrived from the payment processor.",
    bannerStyle: "bg-gray-100 border-gray-200 text-gray-700",
    impact: "TRANSACTION REFLECTS LAST CONFIRMED AUTHORITATIVE STATE.",
    ownerRoute: "WEBHOOK LISTENER / POLLER",
    requiredBehavior:
      "DISPLAY PENDING NOTIFICATION; ALLOW MANUAL STATUS REQUERY.",
    resumption: "Process incoming callback or manual verification ping.",
  },
  {
    id: "duplicate",
    number: "04",
    title: "Duplicate click",
    bannerText:
      "Multiple submission attempts detected for the same instruction action.",
    bannerStyle: "bg-gray-100 border-gray-200 text-gray-700",
    impact: "EXTRA TRANSACTION REQUESTS IGNORED BY IDEMPOTENCY LOCK.",
    ownerRoute: "IDEMPOTENCY GUARD",
    requiredBehavior:
      "PREVENT DOUBLE EXECUTION; SHOW EXISTING ACTIVE INSTRUCTION.",
    resumption: "Proceed with the original unique transaction state.",
  },
  {
    id: "sow",
    number: "05",
    title: "SOW changed during review",
    bannerText:
      "Statement of Work modified while milestone review or funding was active.",
    bannerStyle: "bg-[#FBF7F1] border-amber-200/60 text-[#92400E]",
    impact: "ACTIVE MILESTONES REQUIRE RE-ALIGNMENT WITH NEW SOW VERSION.",
    ownerRoute: "CONTRACT / SOW GOVERNANCE",
    requiredBehavior: "PAUSE AUTOMATED RELEASE UNTIL PARTIES RE-CONFIRM TERMS.",
    resumption: "Re-acceptance of milestone scope and funding validation.",
  },
  {
    id: "refund",
    number: "06",
    title: "Refund vs payout conflict",
    bannerText:
      "Refund request initiated concurrently with an authorized payout instruction.",
    bannerStyle: "bg-[#FBF7F1] border-amber-200/60 text-[#92400E]",
    impact: "PAYOUT SUSPENDED PENDING DISPUTE / REFUND RESOLUTION.",
    ownerRoute: "SETTLEMENT ARBITRATION",
    requiredBehavior:
      "PRIORITIZE AUTHORITATIVE HOLD OVER AUTOMATED SETTLEMENT.",
    resumption: "Resolution of refund claim determines final ledger routing.",
  },
] as const;

export default function PaymentProtectionHolds() {
  const [activeScenarioId, setActiveScenarioId] = useState<string>("dispute");
  const activeScenario =
    SCENARIOS.find((s) => s.id === activeScenarioId) || SCENARIOS[0];

  return (
    <section
      id="holds"
      className="relative w-full bg-white text-[#0E2430] px-6 md:px-12 lg:px-20 py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left">
        {/* Header */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="w-6 h-[2px] bg-[#0B6657]" />
              <span className="text-xs md:text-sm font-semibold tracking-widest text-[#0B6657] uppercase">
                HOLDS AND DISPUTES
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-[#0E2430]">
              When something changes,{" "}
              <span className="text-[#0B6657]">
                the state stays explainable.
              </span>
              
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-gray-500 max-w-xs lg:text-right leading-relaxed">
            Neutral labels. No fault. Pick a scenario.
          </p>
        </div>

        {/* Main Grid: Scenarios Selector (Left) & Active Details (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-start">
          {/* Left Column: 6 Scenario Selectors */}
          <div className="lg:col-span-5 flex flex-col space-y-3">
            {SCENARIOS.map((item) => {
              const isActive = activeScenarioId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveScenarioId(item.id)}
                  className={`rounded-2xl p-4 sm:p-5 flex items-center justify-between cursor-pointer transition-all border ${
                    isActive
                      ? "bg-white text-[#0E2430] border-[#0E2430] shadow-md ring-1 ring-[#0E2430]/10"
                      : "bg-white text-gray-700 border-gray-200/80 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <span
                      className={`text-xs font-mono font-bold ${isActive ? "text-[#0B6657]" : "text-gray-400"}`}
                    >
                      {item.number}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-[#0E2430]">
                      {item.title}
                    </h3>
                  </div>

                  {isActive && (
                    <span className="text-[#0B6657] font-bold text-sm">→</span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Active Scenario Details & Image */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            {/* Scenario Banner */}
            <div
              className={`rounded-2xl p-5 sm:p-6 border flex items-start space-x-3 shadow-sm ${activeScenario.bannerStyle}`}
            >
              <span className="text-base font-bold shrink-0 mt-0.5">⚠️</span>
              <div className="flex flex-col">
                <h4 className="text-sm font-bold mb-1">
                  {activeScenario.title}
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed">
                  {activeScenario.bannerText}
                </p>
              </div>
            </div>

            {/* 2x2 Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Impact */}
              <div className="rounded-2xl p-5 border border-gray-200/80 shadow-sm flex flex-col justify-between">
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-2">
                  IMPACT
                </span>
                <p className="text-xs sm:text-sm font-bold text-[#0E2430] uppercase tracking-wide">
                  {activeScenario.impact}
                </p>
              </div>

              {/* Owner / Route */}
              <div className="rounded-2xl p-5 border border-gray-200/80 shadow-sm flex flex-col justify-between">
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-2">
                  OWNER / ROUTE
                </span>
                <p className="text-xs sm:text-sm font-bold text-[#0E2430] uppercase tracking-wide">
                  {activeScenario.ownerRoute}
                </p>
              </div>

              {/* Required Behavior */}
              <div className="rounded-2xl p-5 border border-gray-200/80 shadow-sm flex flex-col justify-between">
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-2">
                  REQUIRED BEHAVIOR
                </span>
                <p className="text-xs sm:text-sm font-semibold text-[#0E2430] uppercase tracking-wide leading-relaxed">
                  {activeScenario.requiredBehavior}
                </p>
              </div>

              {/* Resumption */}
              <div className="rounded-2xl p-5 border border-gray-200/80 shadow-sm flex flex-col justify-between">
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-2">
                  RESUMPTION
                </span>
                <p className="text-xs sm:text-sm font-medium text-gray-700 leading-relaxed">
                  {activeScenario.resumption}
                </p>
              </div>
            </div>

            {/* Bottom Image */}
            <div className="relative w-full aspect-[26/9] rounded-3xl overflow-hidden shadow-sm">
              <img
                src="/images/how/6.png"
                alt="Holds and disputes secure management scenario illustration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
