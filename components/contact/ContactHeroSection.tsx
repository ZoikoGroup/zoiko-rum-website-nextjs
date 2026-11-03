"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, AlertTriangle } from "lucide-react";

type TopicOption =
  | "Company information"
  | "Partnership enquiry"
  | "Feedback"
  | "Something else";

export default function ContactHeroSection() {
  const [selectedTopic, setSelectedTopic] = useState<TopicOption>(
    "Company information",
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [country, setCountry] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section
      id="contact-hero"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading, Subtitle & Warning Callout */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                COMPANY &middot; CONTACT
              </span>
            </div>

            <h1 className="text-4xl sm:text-[52px] lg:text-[58px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
              Reach the <br />
              right <br />
              <span className="text-[#0E5A44]">Zoikorum</span> <br />
              <span className="text-[#0E5A44]">team.</span>
            </h1>

            <p className="text-xs sm:text-sm text-[#4B5563] font-normal leading-relaxed max-w-md mb-8">
              Choose what you need help with. Sales, support, privacy, security,
              media, careers and other requests use separate approved routes so
              they reach the right owner.
            </p>

            {/* Action Buttons Row */}
            <div className="flex items-center gap-3 flex-wrap">
              <Link
                href="#contact-reasons"
                className="inline-flex items-center gap-2 bg-[#0E5A44] hover:bg-[#0A4333] text-white text-xs font-semibold px-5 py-3 rounded-xl transition-colors shadow-2xs font-mono"
              >
                <span>Choose a contact reason</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/help"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-50 border border-black/15 text-[#111827] text-xs font-semibold px-5 py-3 rounded-xl transition-colors shadow-2xs font-mono"
              >
                Visit Help Center
              </Link>
            </div>
          </div>

          {/* Warning Banner Callout */}
          <div className="bg-[#FEF3C7]/80 rounded-2xl p-4.5 border border-amber-200/90 flex items-start gap-3 text-xs text-[#92400E] leading-relaxed">
            <AlertTriangle className="w-4 h-4 text-[#92400E] shrink-0 mt-0.5" />
            <p className="font-normal">
              Do not submit passwords, payment-card details, sensitive client
              material or security-vulnerability details through a general
              contact form.
            </p>
          </div>
        </div>

        {/* Right Column: Contact Form Box */}
        <div className="lg:col-span-7 bg-white rounded-[32px] p-6 sm:p-10 border border-black/10 shadow-[0_4px_20px_#0000001A]">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Topic Selector Pills */}
            <div className="flex flex-col gap-3">
              <label className="text-xs font-bold text-[#111827] flex items-center gap-1">
                What is this about?
                <span className="text-[#0E5A44]">*</span>
              </label>

              <div className="flex items-center gap-2 flex-wrap">
                {(
                  [
                    "Company information",
                    "Partnership enquiry",
                    "Feedback",
                    "Something else",
                  ] as TopicOption[]
                ).map((topic) => {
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

            {/* Name & Email Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827] flex items-center gap-1.5">
                  Name
                  <span className="text-[10px] font-mono font-normal text-gray-400">
                    optional
                  </span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-transparent border-b border-black/15 pb-2 text-xs text-[#111827] placeholder:text-gray-400 focus:outline-hidden focus:border-[#0E5A44] transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#111827] flex items-center gap-1">
                  Email
                  <span className="text-[#0E5A44]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-transparent border-b border-black/15 pb-2 text-xs text-[#111827] placeholder:text-gray-400 focus:outline-hidden focus:border-[#0E5A44] transition-colors"
                />
              </div>
            </div>

            {/* Organization & Country Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
              <label className="text-xs font-bold text-[#111827] flex items-center gap-1">
                Message
                <span className="text-[#0E5A44]">*</span>
              </label>

              <div className="relative">
                <textarea
                  rows={4}
                  required
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help? Keep it brief — no passwords, card details, client material or vulnerability details."
                  className="w-full bg-white border border-black/15 rounded-2xl p-4 text-xs text-[#111827] placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#0E5A44]/20 focus:border-[#0E5A44] resize-none"
                />
                <span className="absolute bottom-3 right-4 text-[10px] font-mono text-gray-400">
                  {message.length}/1000
                </span>
              </div>
            </div>

            {/* Checkbox Consent */}
            <div className="flex items-start gap-3 pt-1">
              <input
                type="checkbox"
                id="contact-consent"
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 rounded-sm border-black/20 text-[#0E5A44] focus:ring-[#0E5A44] cursor-pointer"
              />
              <label
                htmlFor="contact-consent"
                className="text-xs text-[#4B5563] leading-relaxed cursor-pointer font-normal"
              >
                I understand my message is handled under the{" "}
                <Link
                  href="/privacy"
                  className="text-[#0E5A44] underline hover:text-[#0A4333]"
                >
                  Privacy Notice
                </Link>{" "}
                and doesn&apos;t create an engagement or professional
                relationship.
              </label>
            </div>

            {/* Submit Bar */}
            <div className="pt-4 border-t border-black/10 flex items-center justify-between gap-4 flex-wrap">
              <button
                type="submit"
                className="bg-[#0E5A44] hover:bg-[#0A4333] text-white text-xs font-semibold px-6 py-2.5 rounded-xl transition-colors cursor-pointer shadow-xs"
              >
                Send message
              </button>

              <span className="text-[11px] font-mono text-gray-500">
                Specialist requests?{" "}
                <Link
                  href="#contact-reasons"
                  className="text-[#0E5A44] underline hover:text-[#0A4333]"
                >
                  Use their routes
                </Link>{" "}
                — they&apos;re faster and safer.
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
