"use client";

import React, { useState } from "react";

interface EnquiryOption {
  id: string;
  title: string;
  description: string;
  destinationBadge: string;
  badgeStyle: "emerald" | "default" | "amber";
  defaultTopic: string;
}

const ENQUIRY_OPTIONS: EnquiryOption[] = [
  {
    id: "general-media-enquiry",
    title: "General media enquiry",
    description: "Questions about the company",
    destinationBadge: "Media desk",
    badgeStyle: "emerald",
    defaultTopic: "Company information",
  },
  {
    id: "fact-check-verification",
    title: "Fact check / verification",
    description: "Confirm a fact",
    destinationBadge: "Comms triager",
    badgeStyle: "default",
    defaultTopic: "Fact verification",
  },
  {
    id: "comment-request",
    title: "Comment request",
    description: "Request a statement",
    destinationBadge: "Comms intake",
    badgeStyle: "default",
    defaultTopic: "Official statement",
  },
  {
    id: "interview-request",
    title: "Interview request",
    description: "Request availability",
    destinationBadge: "Comms triager",
    badgeStyle: "default",
    defaultTopic: "Executive interview",
  },
  {
    id: "media-asset-request",
    title: "Media asset request",
    description: "Logos, imagery, fact sheet",
    destinationBadge: "Resources",
    badgeStyle: "amber",
    defaultTopic: "Brand assets",
  },
  {
    id: "security-vulnerability",
    title: "Security vulnerability",
    description: "A potential security issue",
    destinationBadge: "Responsible Disclosure",
    badgeStyle: "amber",
    defaultTopic: "Security disclosure",
  },
  {
    id: "privacy-data-request",
    title: "Privacy / data request",
    description: "Your personal data",
    destinationBadge: "Privacy Officer",
    badgeStyle: "amber",
    defaultTopic: "Privacy inquiry",
  },
  {
    id: "sales-support-careers",
    title: "Sales, support or careers",
    description: "Not a media request",
    destinationBadge: "Contact / Support",
    badgeStyle: "amber",
    defaultTopic: "General inquiry",
  },
];

export default function MediaEnquiriesSection() {
  const [selectedOptionId, setSelectedOptionId] = useState<string>(
    "general-media-enquiry",
  );

  // Form state
  const [name, setName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [outlet, setOutlet] = useState("");
  const [requestText, setRequestText] = useState("");
  const [deadline, setDeadline] = useState("");
  const [timezone, setTimezone] = useState("UTC-08:00 Pacific");

  const selectedOption =
    ENQUIRY_OPTIONS.find((opt) => opt.id === selectedOptionId) ||
    ENQUIRY_OPTIONS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section
      id="media-enquiries"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                MEDIA ENQUIRIES
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight leading-[1.08]">
              Reach the right <br />
              <span className="text-[#0E5A44]">communications owner.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed">
            Choose what you need — some requests have a more precise destination
            than the media desk.
          </p>
        </div>

        {/* 2-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Destination Options Selector Stack */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {ENQUIRY_OPTIONS.map((option) => {
              const isSelected = selectedOptionId === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedOptionId(option.id)}
                  className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between gap-4 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white border-[#0E5A44] ring-1 ring-[#0E5A44] shadow-xs"
                      : "bg-white border-black/10 hover:border-black/20 hover:bg-gray-50/60"
                  }`}
                >
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-xs sm:text-sm font-bold text-[#111827]">
                      {option.title}
                    </h3>
                    <p className="text-[11px] text-[#6B7280] font-normal">
                      {option.description}
                    </p>
                  </div>

                  {/* Destination Badge Pill */}
                  <span
                    className={`text-[10px] font-mono font-medium px-2.5 py-1 rounded-full border shrink-0 ${
                      isSelected
                        ? "bg-[#E1EDE8] text-[#0E5A44] border-[#0E5A44]/20 font-bold"
                        : option.badgeStyle === "amber"
                          ? "bg-[#FEF3C7]/60 text-[#92400E] border-amber-200"
                          : "bg-gray-100 text-gray-600 border-black/10"
                    }`}
                  >
                    {option.destinationBadge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Media Form Card */}
          <div className="lg:col-span-7 bg-white rounded-[32px] border border-black/10 shadow-[0_4px_20px_#0000001A] overflow-hidden">
            {/* Form Top Bar */}
            <div className="bg-[#F6F4EF] p-6 border-b border-black/10 flex items-center justify-between">
              <h3 className="text-base font-bold text-[#111827]">
                {selectedOption.title}
              </h3>

              <span className="text-[10px] font-mono text-gray-500 bg-white border border-black/10 px-2.5 py-1 rounded-full">
                Demo &middot; not sent
              </span>
            </div>

            {/* Form Content */}
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 flex flex-col gap-5"
            >
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827] flex items-center gap-1">
                  Name
                  <span className="text-[#0E5A44]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-black/15 rounded-xl px-3.5 py-2.5 text-xs text-[#111827] focus:outline-hidden focus:ring-2 focus:ring-[#0E5A44]/20 focus:border-[#0E5A44]"
                />
              </div>

              {/* Work Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827] flex items-center gap-1">
                  Work email
                  <span className="text-[#0E5A44]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  className="w-full bg-white border border-black/15 rounded-xl px-3.5 py-2.5 text-xs text-[#111827] focus:outline-hidden focus:ring-2 focus:ring-[#0E5A44]/20 focus:border-[#0E5A44]"
                />
              </div>

              {/* Outlet / Organization */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827] flex items-center gap-1.5">
                  Outlet / organization
                  <span className="text-[10px] font-mono font-normal text-gray-400">
                    optional
                  </span>
                </label>
                <input
                  type="text"
                  value={outlet}
                  onChange={(e) => setOutlet(e.target.value)}
                  className="w-full bg-white border border-black/15 rounded-xl px-3.5 py-2.5 text-xs text-[#111827] focus:outline-hidden focus:ring-2 focus:ring-[#0E5A44]/20 focus:border-[#0E5A44]"
                />
              </div>

              {/* Topic */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827]">
                  Topic
                </label>
                <input
                  type="text"
                  readOnly
                  value={selectedOption.defaultTopic}
                  className="w-full bg-gray-50 border border-black/10 rounded-xl px-3.5 py-2.5 text-xs text-[#4B5563] cursor-not-allowed font-medium"
                />
              </div>

              {/* Your Request */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827] flex items-center gap-1">
                  Your request
                  <span className="text-[#0E5A44]">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={requestText}
                  onChange={(e) => setRequestText(e.target.value)}
                  placeholder="Briefly describe your request and angle."
                  className="w-full bg-white border border-black/15 rounded-xl p-3.5 text-xs text-[#111827] placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#0E5A44]/20 focus:border-[#0E5A44] resize-none"
                />
              </div>

              {/* Notice Warning Banner */}
              <p className="text-xs text-[#111827] font-semibold py-1">
                Don&apos;t include confidential, embargoed or sensitive personal
                information.
              </p>

              {/* Deadline */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827] flex items-center gap-1.5">
                  Deadline
                  <span className="text-[10px] font-mono font-normal text-gray-400">
                    optional
                  </span>
                </label>
                <input
                  type="text"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  placeholder="e.g. 14 Nov 17:00"
                  className="w-full bg-white border border-black/15 rounded-xl px-3.5 py-2.5 text-xs text-[#111827] placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#0E5A44]/20 focus:border-[#0E5A44]"
                />
              </div>

              {/* Timezone */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827]">
                  Timezone
                </label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full bg-white border border-black/15 rounded-xl px-3.5 py-2.5 text-xs text-[#111827] focus:outline-hidden focus:ring-2 focus:ring-[#0E5A44]/20 focus:border-[#0E5A44] cursor-pointer"
                >
                  <option value="UTC-08:00 Pacific">UTC-08:00 Pacific</option>
                  <option value="UTC-05:00 Eastern">UTC-05:00 Eastern</option>
                  <option value="UTC+00:00 London">UTC+00:00 London</option>
                  <option value="UTC+01:00 Central European">
                    UTC+01:00 Central European
                  </option>
                </select>
              </div>

              {/* Bottom Submit Footer Bar */}
              <div className="pt-4 border-t border-black/10 flex items-center justify-between gap-4 mt-2">
                <span className="text-[11px] font-mono text-gray-500">
                  A deadline helps triage — it isn&apos;t a response guarantee.
                </span>

                <button
                  type="submit"
                  className="bg-[#0E5A44] hover:bg-[#0A4333] text-white text-xs font-semibold px-6 py-2.5 rounded-xl transition-colors cursor-pointer shrink-0 shadow-xs"
                >
                  Send request
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
