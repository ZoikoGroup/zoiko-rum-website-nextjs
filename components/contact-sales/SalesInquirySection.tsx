"use client";

import React, { useState } from "react";
import Link from "next/link";

type DiscussionTopic =
  | "Marketplace sourcing"
  | "Enterprise governance"
  | "Procurement, legal & finance"
  | "Trust, security & privacy"
  | "Technical & integration"
  | "Plans & pricing"
  | "Something else";

export default function SalesInquirySection() {
  const [selectedTopic, setSelectedTopic] = useState<DiscussionTopic>(
    "Marketplace sourcing",
  );
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [role, setRole] = useState("");
  const [country, setCountry] = useState("");
  const [message, setMessage] = useState("");
  const [updatesConsent, setUpdatesConsent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const topicsList: DiscussionTopic[] = [
    "Marketplace sourcing",
    "Enterprise governance",
    "Procurement, legal & finance",
    "Trust, security & privacy",
    "Technical & integration",
    "Plans & pricing",
    "Something else",
  ];

  return (
    <section
      id="sales-inquiry"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-10">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              SALES ENQUIRY
            </span>
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
          </div>

          <h2 className="text-4xl sm:text-[50px] lg:text-[54px] font-semibold tracking-tight leading-[1.08]">
            Tell us enough to <span className="text-[#0E5A44]">route</span>{" "}
            <br />
            <span className="text-[#0E5A44]">the conversation.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal leading-relaxed mt-1">
            Only routing-essential business context. Takes about a minute.
          </p>
        </div>

        {/* Centered Form Card */}
        <div className="w-full bg-white rounded-[32px] p-6 sm:p-10 border border-black/10 shadow-[0_4px_20px_#0000001A]">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Topic Selector Pills */}
            <div className="flex flex-col gap-3">
              <label className="text-xs font-bold text-[#111827] flex items-center gap-1">
                What would you like to discuss?
                <span className="text-[#0E5A44]">*</span>
              </label>

              <div className="flex items-center gap-2 flex-wrap">
                {topicsList.map((topic) => {
                  const isSelected = selectedTopic === topic;

                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                        isSelected
                          ? "bg-white border-[#0E5A44] text-[#0E5A44] ring-1 ring-[#0E5A44] font-semibold"
                          : "bg-white border-black/15 text-[#4B5563] hover:border-black/30"
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* First Name & Last Name Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827] flex items-center gap-1.5">
                  First name
                  <span className="text-[10px] font-mono font-normal text-gray-400">
                    optional
                  </span>
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  className="w-full bg-transparent border-b border-black/15 pb-2 text-xs text-[#111827] placeholder:text-gray-400 focus:outline-hidden focus:border-[#0E5A44] transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827] flex items-center gap-1.5">
                  Last name
                  <span className="text-[10px] font-mono font-normal text-gray-400">
                    optional
                  </span>
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  className="w-full bg-transparent border-b border-black/15 pb-2 text-xs text-[#111827] placeholder:text-gray-400 focus:outline-hidden focus:border-[#0E5A44] transition-colors"
                />
              </div>
            </div>

            {/* Work Email & Organization Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                  placeholder="name@company.com"
                  className="w-full bg-transparent border-b border-black/15 pb-2 text-xs text-[#111827] placeholder:text-gray-400 focus:outline-hidden focus:border-[#0E5A44] transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827] flex items-center gap-1.5">
                  Organization
                  <span className="text-[10px] font-mono font-normal text-gray-400">
                    optional
                  </span>
                </label>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Company or firm"
                  className="w-full bg-transparent border-b border-black/15 pb-2 text-xs text-[#111827] placeholder:text-gray-400 focus:outline-hidden focus:border-[#0E5A44] transition-colors"
                />
              </div>
            </div>

            {/* Role / Function & Country / Region Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827] flex items-center gap-1.5">
                  Role / function
                  <span className="text-[10px] font-mono font-normal text-gray-400">
                    optional
                  </span>
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-transparent border-b border-black/15 pb-2 text-xs text-[#111827] focus:outline-hidden focus:border-[#0E5A44] transition-colors cursor-pointer"
                >
                  <option value="">Select</option>
                  <option value="Executive">Executive / Leadership</option>
                  <option value="Procurement">Procurement / Legal</option>
                  <option value="Product">Product / Engineering</option>
                  <option value="Operations">Operations / Finance</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827] flex items-center gap-1.5">
                  Country / region
                  <span className="text-[10px] font-mono font-normal text-gray-400">
                    optional
                  </span>
                </label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-transparent border-b border-black/15 pb-2 text-xs text-[#111827] focus:outline-hidden focus:border-[#0E5A44] transition-colors cursor-pointer"
                >
                  <option value="">Select</option>
                  <option value="US">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="CA">Canada</option>
                  <option value="AU">Australia</option>
                  <option value="EU">European Union</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Message Area */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#111827] flex items-center gap-1.5">
                Message
                <span className="text-[10px] font-mono font-normal text-gray-400">
                  optional
                </span>
              </label>

              <div className="relative">
                <textarea
                  rows={4}
                  maxLength={600}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Briefly, what are you evaluating? No passwords, API keys, payment details, ID documents, client files or vulnerability details."
                  className="w-full bg-white border border-black/15 rounded-2xl p-4 text-xs text-[#111827] placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#0E5A44]/20 focus:border-[#0E5A44] resize-none"
                />
                <span className="absolute bottom-3 right-4 text-[10px] font-mono text-gray-400">
                  {message.length}/600
                </span>
              </div>
            </div>

            {/* Product Updates Checkbox */}
            <div className="flex items-center gap-3 pt-1">
              <input
                type="checkbox"
                id="sales-updates-consent"
                checked={updatesConsent}
                onChange={(e) => setUpdatesConsent(e.target.checked)}
                className="rounded-sm border-black/20 text-[#0E5A44] focus:ring-[#0E5A44] cursor-pointer"
              />
              <label
                htmlFor="sales-updates-consent"
                className="text-xs text-[#4B5563] cursor-pointer font-normal"
              >
                Send me occasional product updates (optional — unsubscribe
                anytime).
              </label>
            </div>

            {/* Submit Button & Disclaimer Bar */}
            <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-2">
              <button
                type="submit"
                className="bg-[#0E5A44] hover:bg-[#0A4333] text-white text-xs font-semibold px-6 py-3 rounded-xl transition-colors cursor-pointer shrink-0 shadow-xs"
              >
                Submit sales inquiry
              </button>

              <span className="text-[11px] font-mono text-gray-500 max-w-sm leading-relaxed">
                Processed for commercial routing under the{" "}
                <Link
                  href="/privacy"
                  className="text-[#0E5A44] underline hover:text-[#0A4333]"
                >
                  Privacy Notice
                </Link>
                . Prefer a walkthrough?{" "}
                <Link
                  href="#demo"
                  className="text-[#0E5A44] underline hover:text-[#0A4333]"
                >
                  Request a Demo
                </Link>
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
