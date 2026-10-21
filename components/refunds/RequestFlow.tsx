"use client"
import React, { useState } from "react";
import Image from "next/image";

export default function RequestFlow(): React.JSX.Element {
  const [requestType, setRequestType] = useState<string>("");
  const [reasonCategory, setReasonCategory] = useState<string>("");
  const [explanation, setExplanation] = useState<string>("");
  const [isMilestone3Checked, setIsMilestone3Checked] = useState<boolean>(true);
  const [isMilestone4Checked, setIsMilestone4Checked] = useState<boolean>(true);
  const [isAck1Checked, setIsAck1Checked] = useState<boolean>(false);
  const [isAck2Checked, setIsAck2Checked] = useState<boolean>(false);

  return (
    <section
      id="request"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                REQUEST FLOW
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] leading-tight">
              Structured fields.{" "}
              <span className="text-[#0E5A44]">No ambiguity.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Try it — validation, confirmation and the &ldquo;submitted
              $\rightarrow$ completed&rdquo; distinction all work.
            </p>
          </div>
        </div>

        {/* Main Grid Layout: Left Interactive Form, Right Image & Info Boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Interactive Cancellation Request Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl overflow-hidden border border-black/10 shadow-sm">
            {/* Top Form Header (#F6F4EF background) */}
            <div className="bg-[#F6F4EF] px-6 py-4 sm:px-8 sm:py-5 flex items-center justify-between border-b border-black/5">
              <span className="text-sm sm:text-base font-bold text-[#111827]">
                Cancellation request
              </span>
              <span className="bg-[#EFECE6] text-[#374151] border border-black/5 text-[10px] font-bold px-2.5 py-1 rounded tracking-wider uppercase font-mono">
                DEMO · NOTHING IS SENT
              </span>
            </div>

            {/* Form Fields Container */}
            <div className="p-6 sm:p-8 flex flex-col gap-6">
              {/* Field 1: Engagement */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#111827] tracking-wide">
                  Engagement
                </label>
                <div className="bg-[#F9F8F6] border border-black/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#374151] font-medium">
                  Finance Transformation · Contract v4 · Milestone 2 accepted
                </div>
              </div>

              {/* Field 2: Request type */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#111827] tracking-wide">
                  Request type
                </label>
                <select
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value)}
                  className="bg-white border border-black/15 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#374151] focus:outline-none focus:border-[#0E5A44]"
                >
                  <option value="" disabled>
                    Select...
                  </option>
                  <option value="cancel-remaining">
                    Cancel remaining scope
                  </option>
                  <option value="refund-review">Request refund review</option>
                  <option value="scope-modification">
                    Modify active milestone scope
                  </option>
                </select>
              </div>

              {/* Field 3: Affected scope */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#111827] tracking-wide">
                  Affected scope
                </label>
                <div className="flex flex-wrap gap-2 pt-1">
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-black/15 bg-white text-xs font-medium text-[#374151] cursor-pointer hover:border-black/30">
                    <input
                      type="checkbox"
                      className="rounded border-black/30 text-[#0E5A44] focus:ring-[#0E5A44]"
                    />
                    <span>Entire remaining engagement</span>
                  </label>
                  <label
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${isMilestone3Checked ? "bg-[#E1EDE8] border-[#0E5A44] text-[#0E5A44]" : "bg-white border-black/15 text-[#374151]"}`}
                  >
                    <input
                      type="checkbox"
                      checked={isMilestone3Checked}
                      onChange={(e) => setIsMilestone3Checked(e.target.checked)}
                      className="rounded border-black/30 text-[#0E5A44] focus:ring-[#0E5A44]"
                    />
                    <span>Milestone 3 · not started</span>
                  </label>
                  <label
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${isMilestone4Checked ? "bg-[#E1EDE8] border-[#0E5A44] text-[#0E5A44]" : "bg-white border-black/15 text-[#374151]"}`}
                  >
                    <input
                      type="checkbox"
                      checked={isMilestone4Checked}
                      onChange={(e) => setIsMilestone4Checked(e.target.checked)}
                      className="rounded border-black/30 text-[#0E5A44] focus:ring-[#0E5A44]"
                    />
                    <span>Milestone 4 · not started</span>
                  </label>
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-black/15 bg-gray-50 text-xs font-medium text-[#9CA3AF] cursor-not-allowed">
                    <input
                      type="checkbox"
                      disabled
                      className="rounded border-gray-300 text-gray-400"
                    />
                    <span>Milestone 2 · accepted</span>
                  </label>
                </div>
                <span className="text-[11px] text-[#9CA3AF] pt-1">
                  Accepted work is not automatically reversible.
                </span>
              </div>

              {/* Field 4: Reason category */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#111827] tracking-wide">
                  Reason category
                </label>
                <select
                  value={reasonCategory}
                  onChange={(e) => setReasonCategory(e.target.value)}
                  className="bg-white border border-black/15 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#374151] focus:outline-none focus:border-[#0E5A44]"
                >
                  <option value="" disabled>
                    Select...
                  </option>
                  <option value="project-pivot">
                    Project pivot or reprioritization
                  </option>
                  <option value="budget-constraint">
                    Budget constraint or re-allocation
                  </option>
                  <option value="timeline-shift">Timeline shift</option>
                  <option value="other">Other engagement adjustment</option>
                </select>
              </div>

              {/* Field 5: Explanation (optional) */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#111827] tracking-wide">
                  Explanation (optional)
                </label>
                <textarea
                  rows={3}
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  placeholder="Context for the reviewer. Avoid unnecessary sensitive data."
                  className="bg-white border border-black/15 rounded-xl p-4 text-xs sm:text-sm text-[#374151] focus:outline-none focus:border-[#0E5A44] resize-none"
                />
                <div className="flex justify-end text-[10px] font-mono text-[#9CA3AF]">
                  {explanation.length} / 600
                </div>
              </div>

              {/* Field 6: Acknowledgements */}
              <div className="flex flex-col gap-3 pt-2">
                <label className="text-xs font-semibold text-[#111827] tracking-wide">
                  Acknowledgements
                </label>
                <label className="flex items-start gap-3 p-3 rounded-xl border border-black/10 bg-white cursor-pointer hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={isAck1Checked}
                    onChange={(e) => setIsAck1Checked(e.target.checked)}
                    className="rounded border-black/30 text-[#0E5A44] focus:ring-[#0E5A44] mt-0.5"
                  />
                  <span className="text-xs text-[#374151] leading-relaxed">
                    I understand submitting is a request, not a completed
                    cancellation.
                  </span>
                </label>
                <label className="flex items-start gap-3 p-3 rounded-xl border border-black/10 bg-white cursor-pointer hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={isAck2Checked}
                    onChange={(e) => setIsAck2Checked(e.target.checked)}
                    className="rounded border-black/30 text-[#0E5A44] focus:ring-[#0E5A44] mt-0.5"
                  />
                  <span className="text-xs text-[#374151] leading-relaxed">
                    I understand cancellation does not automatically mean a
                    refund.
                  </span>
                </label>
              </div>
            </div>

            {/* Form Footer (#FCFBF9 background) */}
            <div className="bg-[#FCFBF9] px-6 py-4 sm:px-8 sm:py-5 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-[11px] text-[#6B7280]">
                Version revalidated before submit · duplicate submits are
                idempotent.
              </span>
              <a
                href="#"
                className="w-full sm:w-auto text-center bg-[#111827] hover:bg-black text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition-colors shadow-xs"
              >
                Review & submit
              </a>
            </div>
          </div>

          {/* Right Column: Image and State Rule Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Image Container */}
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-sm border border-black/5 bg-gray-100">
              <Image
                src="/images/refund/11.png"
                alt="Professional submitting cancellation request on laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Before Submit Card */}
            <div className="bg-white border border-black/10 rounded-2xl p-5 shadow-2xs">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-[1.5px] bg-[#0E5A44]" />
                <span className="text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase font-mono">
                  BEFORE SUBMIT
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                If contract, milestone, payment, hold, dispute or approval state
                changed, submit is blocked and the preview refreshes.
              </p>
            </div>

            {/* After Submit Card */}
            <div className="bg-white border border-black/10 rounded-2xl p-5 shadow-2xs">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-[1.5px] bg-[#0E5A44]" />
                <span className="text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase font-mono">
                  AFTER SUBMIT
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Request ID, status, next responsible actor and notifications —
                without invented timing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
