"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function StartupDefineNeed() {
  const [outcome, setOutcome] = useState(
    "We need an investor-ready financial model and organized data room for our seed extension, ready in about six weeks."
  );
  const [selectedChips, setSelectedChips] = useState<string[]>([
    "Finance & Accounting",
    "Financial modeling",
  ]);
  const [deliverables, setDeliverables] = useState(
    "3-statement model, assumptions book, data room index"
  );
  const [targetStart, setTargetStart] = useState("Early November · ~6 weeks");
  const [geography, setGeography] = useState("Remote · United States");
  const [commercialPref, setCommercialPref] = useState(
    "Fixed fee or quote, where supported"
  );
  const [confidential, setConfidential] = useState(true);

  const toggleChip = (chip: string) => {
    if (selectedChips.includes(chip)) {
      setSelectedChips(selectedChips.filter((c) => c !== chip));
    } else {
      setSelectedChips([...selectedChips, chip]);
    }
  };

  return (
    <section id="define-need" className="relative w-full bg-[#F3F4F0] text-[#10212B] px-6 sm:px-10 lg:px-20 py-24 border-t border-gray-200/80">
      <div className="max-w-[1136px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Column: Heading & Visual Info Card */}
        <div className="lg:col-span-5 flex flex-col">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-[2px] bg-[#0B6657]" />
            <span className="text-xs md:text-sm font-semibold tracking-wide text-[#0B6657]">
              Define the need
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#10212B] tracking-tight leading-[1.12] mb-5">
            Start with the outcome, not a job title.
          </h2>

          <p className="text-[#56636B] text-base md:text-lg leading-relaxed font-normal mb-8">
            Describe what success looks like and what must be delivered. ZoikoRum suggests categories and capabilities for you to review, and shows who will see your brief before anything is shared.
          </p>

          {/* Photographic Card */}
          <div className="relative w-full rounded-2xl overflow-hidden border border-gray-200/90 bg-white shadow-md">
            <Image
              src="/images/startups/define-need-card.png"
              alt="Define the Need Workflow Visual"
              width={502}
              height={254}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Right Column: Interactive Need Composer Card */}
        <div className="lg:col-span-7 rounded-3xl bg-white border border-gray-200/90 p-6 sm:p-8 lg:p-10 shadow-lg">
          {/* Textarea outcome prompt */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-[#10212B] mb-2.5">
              What outcome do you need specialist help with?
            </label>
            <textarea
              rows={3}
              value={outcome}
              onChange={(e) => setOutcome(e.target.value)}
              className="w-full rounded-xl bg-[#F8FAF9] border border-gray-200 px-4 py-3 text-sm sm:text-[15px] text-[#10212B] placeholder-gray-400 focus:outline-none focus:border-[#0B6657] transition-colors leading-relaxed resize-none shadow-xs"
            />
          </div>

          {/* Suggested chips row */}
          <div className="mb-6">
            <span className="block text-xs text-[#56636B] mb-2.5 font-medium">
              Suggested from your description. Review before use:
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => toggleChip("Finance & Accounting")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedChips.includes("Finance & Accounting")
                    ? "bg-[#E8F8F2] text-[#0A5E50] border border-[#0A5E50]"
                    : "bg-[#F8FAF9] text-[#56636B] border border-gray-200"
                }`}
              >
                <span>Finance & Accounting</span>
                {selectedChips.includes("Finance & Accounting") && (
                  <Check className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleChip("Financial modeling")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedChips.includes("Financial modeling")
                    ? "bg-[#E8F8F2] text-[#0A5E50] border border-[#0A5E50]"
                    : "bg-[#F8FAF9] text-[#0A5E50] border border-gray-200"
                }`}
              >
                <span>+ Financial modeling</span>
              </button>

              <button
                type="button"
                onClick={() => toggleChip("Fundraising support")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedChips.includes("Fundraising support")
                    ? "bg-[#E8F8F2] text-[#0A5E50] border border-[#0A5E50]"
                    : "bg-[#F8FAF9] text-[#0A5E50] border border-gray-200"
                }`}
              >
                <span>+ Fundraising support</span>
              </button>

              <button
                type="button"
                onClick={() => toggleChip("Not sure")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedChips.includes("Not sure")
                    ? "bg-[#E8F8F2] text-[#0A5E50] border border-[#0A5E50]"
                    : "bg-[#F8FAF9] text-[#56636B] border border-gray-200"
                }`}
              >
                <span>Not sure</span>
              </button>
            </div>
          </div>

          {/* 2-column input fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-xs font-semibold text-[#56636B] mb-1.5">
                What must be delivered?
              </label>
              <input
                type="text"
                value={deliverables}
                onChange={(e) => setDeliverables(e.target.value)}
                className="w-full rounded-xl bg-[#F8FAF9] border border-gray-200 px-3.5 py-2.5 text-xs sm:text-sm text-[#000000] focus:outline-none focus:border-[#0B6657] transition-colors shadow-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#56636B] mb-1.5">
                Target start
              </label>
              <input
                type="text"
                value={targetStart}
                onChange={(e) => setTargetStart(e.target.value)}
                className="w-full rounded-xl bg-[#F8FAF9] border border-gray-200 px-3.5 py-2.5 text-xs sm:text-sm text-[#000000] focus:outline-none focus:border-[#0B6657] transition-colors shadow-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#56636B] mb-1.5">
                Service geography
              </label>
              <input
                type="text"
                value={geography}
                onChange={(e) => setGeography(e.target.value)}
                className="w-full rounded-xl bg-[#F8FAF9] border border-gray-200 px-3.5 py-2.5 text-xs sm:text-sm text-[#000000] focus:outline-none focus:border-[#0B6657] transition-colors shadow-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#56636B] mb-1.5">
                Commercial preference (optional)
              </label>
              <input
                type="text"
                value={commercialPref}
                onChange={(e) => setCommercialPref(e.target.value)}
                className="w-full rounded-xl bg-[#F8FAF9] border border-gray-200 px-3.5 py-2.5 text-xs sm:text-sm text-[#757575] focus:outline-none focus:border-[#0B6657] transition-colors shadow-xs"
              />
            </div>
          </div>

          {/* Confidentiality checkbox */}
          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F8FAF9] border border-gray-200 mb-6">
            <input
              type="checkbox"
              id="confidential-cb"
              checked={confidential}
              onChange={(e) => setConfidential(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded text-[#0B6657] bg-white border-gray-300 focus:ring-0 cursor-pointer"
            />
            <label htmlFor="confidential-cb" className="cursor-pointer">
              <span className="block text-xs sm:text-sm font-semibold text-[#10212B]">
                Keep details confidential until I invite someone
              </span>
              <span className="block text-xs text-[#56636B] mt-0.5">
                Attachments are scanned and shared only with invited professionals.
              </span>
            </label>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              className="px-5 py-2.5 rounded-full border border-gray-300 text-xs sm:text-sm font-semibold text-[#10212B] hover:bg-gray-100 transition-colors shadow-xs"
            >
              Save draft
            </button>
            <button
              type="button"
              className="px-6 py-2.5 rounded-full bg-[#0B6657] text-white text-xs sm:text-sm font-bold hover:bg-[#095447] transition-colors shadow-md"
            >
              Review and post requirement
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
