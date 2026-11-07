"use client";

import React from "react";

const pageSubNav = [
  { label: "ON THIS PAGE", isHeading: true },
  { label: "Key facts", href: "#key-facts", active: true },
  { label: "Who owns what", href: "#who-owns-what" },
  { label: "Platform role", href: "#platform-role" },
  { label: "No advice", href: "#no-advice" },
  { label: "Verification", href: "#verification" },
  { label: "Suitability", href: "#suitability" },
  { label: "No guarantee", href: "#no-guarantee" },
  { label: "Jurisdiction", href: "#jurisdiction" },
  { label: "FAQ", href: "#faq" },
];

const keyFacts = [
  {
    number: "01",
    text: "ZoikoRum™ is operated by Zoiko Tech Inc., a Zoiko Group company.",
    isDark: true,
  },
  {
    number: "02",
    text: "Marketplace professionals are generally independent third parties or members of professional-services organizations — not ZoikoRum employees unless a specific relationship is expressly stated.",
    isDark: false,
  },
  {
    number: "03",
    text: "Verification describes defined checks. It does not guarantee suitability, performance or outcomes.",
    isDark: false,
  },
  {
    number: "04",
    text: "Professional eligibility, regulated services, payment features and other capabilities can differ by jurisdiction.",
    isDark: false,
  },
];

export default function DisclaimerKeyFacts() {
  return (
    <section
      id="key-facts"
      className="relative w-full bg-white text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-14 border-b border-gray-200/60"
    >
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:flex flex-col gap-10 max-w-7xl w-full mx-auto">
        {/* On This Page Horizontal Sub-nav Bar */}
        <div className="w-full border-b border-gray-200 pb-3 overflow-x-auto">
          <div className="flex items-center gap-6 text-xs min-w-[700px]">
            {pageSubNav.map((item, idx) => {
              if (item.isHeading) {
                return (
                  <span
                    key={idx}
                    className="text-[10px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono mr-2"
                  >
                    {item.label}
                  </span>
                );
              }

              return (
                <a
                  key={idx}
                  href={item.href}
                  className={`transition-colors whitespace-nowrap ${
                    item.active
                      ? "text-[#0D1C27] font-bold border-b-2 border-[#0D1C27] pb-3"
                      : "text-[#5A6A78] hover:text-[#0D1C27]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>

        {/* Section Header */}
        <div className="flex flex-col gap-2 max-w-3xl pt-2">
          <span className="text-[#0B6657] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
            — IN SHORT
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12]">
            Four facts{" "}
            <span className="text-[#0B6657]">to know first.</span>
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {keyFacts.map((fact, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all ${
                fact.isDark
                  ? "bg-[#0D1C27] text-white shadow-md"
                  : "bg-white border border-gray-200/80 text-[#0D1C27] shadow-xs hover:border-gray-300"
              }`}
            >
              <div>
                <span className="text-xs font-mono font-bold text-[#0B6657] tracking-wider block mb-4">
                  {fact.number}
                </span>
                <p
                  className={`text-xs sm:text-[13px] leading-relaxed ${
                    fact.isDark ? "text-gray-200 font-medium" : "text-[#5A6A78]"
                  }`}
                >
                  {fact.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* On This Page Horizontal Sub-nav Bar */}
        <div className="w-full border-b border-gray-200 pb-2.5 overflow-x-auto mb-6">
          <div className="flex items-center gap-4 text-xs min-w-[500px]">
            {pageSubNav.map((item, idx) => {
              if (item.isHeading) {
                return (
                  <span
                    key={idx}
                    className="text-[9px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono mr-1"
                  >
                    {item.label}
                  </span>
                );
              }

              return (
                <a
                  key={idx}
                  href={item.href}
                  className={`transition-colors whitespace-nowrap text-xs ${
                    item.active
                      ? "text-[#0D1C27] font-bold border-b-2 border-[#0D1C27] pb-2"
                      : "text-[#5A6A78]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>

        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-5">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — IN SHORT
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            Four facts{" "}
            <span className="text-[#0B6657]">to know first.</span>
          </h2>
        </div>

        {/* 4 Cards Stacked */}
        <div className="flex flex-col gap-3.5">
          {keyFacts.map((fact, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all ${
                fact.isDark
                  ? "bg-[#0D1C27] text-white shadow-md"
                  : "bg-white border border-gray-200/80 text-[#0D1C27] shadow-2xs"
              }`}
            >
              <div>
                <span className="text-xs font-mono font-bold text-[#0B6657] tracking-wider block mb-2">
                  {fact.number}
                </span>
                <p
                  className={`text-xs leading-relaxed ${
                    fact.isDark ? "text-gray-200" : "text-[#5A6A78]"
                  }`}
                >
                  {fact.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
