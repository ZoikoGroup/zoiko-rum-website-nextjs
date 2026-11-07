"use client";

import React from "react";
import Image from "next/image";
import {
  Cookie as CookieIcon,
  HardDrive,
  Zap,
  Smartphone,
  User,
  Layout,
  PlusCircle,
} from "lucide-react";

const pageSubNav = [
  { label: "ON THIS PAGE", isHeading: true },
  { label: "Definitions", href: "#definitions", active: true },
  { label: "Categories", href: "#categories" },
  { label: "Inventory", href: "#inventory" },
  { label: "Boundaries", href: "#boundaries" },
  { label: "Regions", href: "#regions" },
  { label: "Versions", href: "#versions" },
  { label: "FAQ", href: "#faq" },
  { label: "Related", href: "#related" },
];

interface DefinitionCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  footnote: string;
}

const definitions: DefinitionCard[] = [
  {
    icon: <CookieIcon className="w-4 h-4 text-[#0B6657]" />,
    title: "Cookie",
    description: "A small browser-stored value, where applicable.",
    footnote: "Not all storage is cookie-based.",
  },
  {
    icon: <HardDrive className="w-4 h-4 text-[#0B6657]" />,
    title: "Local / session storage",
    description: "A browser storage mechanism, if used.",
    footnote: "Not called a cookie for convenience.",
  },
  {
    icon: <Zap className="w-4 h-4 text-[#0B6657]" />,
    title: "Pixel / tag",
    description: "A resource or code used for an approved purpose, if deployed.",
    footnote: "No vendor or data flow inferred.",
  },
  {
    icon: <Smartphone className="w-4 h-4 text-[#0B6657]" />,
    title: "SDK",
    description: "An application or software component, if used.",
    footnote: "No proprietary internals exposed.",
  },
  {
    icon: <User className="w-4 h-4 text-[#0B6657]" />,
    title: "Device / browser identifier",
    description: "A source-defined identifier, if used.",
    footnote: "No fingerprinting claim invented.",
  },
  {
    icon: <Layout className="w-4 h-4 text-[#0B6657]" />,
    title: "Embedded content",
    description: "Third-party content that may set or read technology where approved.",
    footnote: "Tracking isn't assumed.",
  },
  {
    icon: <PlusCircle className="w-4 h-4 text-[#0B6657]" />,
    title: "Similar technology",
    description: "Only source-defined comparable mechanisms.",
    footnote: "No catch-all legal overreach.",
  },
];

export default function CookieDefinitions() {
  return (
    <section id="definitions" className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-14 border-b border-gray-200/60">
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:flex flex-col gap-10 max-w-7xl w-full mx-auto">
        {/* On This Page Horizontal Sub-nav Bar */}
        <div className="w-full border-b border-gray-200 pb-3 overflow-x-auto">
          <div className="flex items-center gap-6 text-xs min-w-[650px]">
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
          <span className="text-[#5A6A78] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
            — WHAT THIS POLICY COVERS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12]">
            Plain definitions —{" "}
            <span className="text-[#0B6657]">only for what&apos;s actually used.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed mt-2">
            These describe technology types that may appear in the current registry. A definition here doesn&apos;t mean every type is in use — the inventory below is the record.
          </p>
        </div>

        {/* 8-Slot Grid: 7 Cards + 1 Image cp2.png in slot 8 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {definitions.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-gray-200/80 p-5 sm:p-6 shadow-xs flex flex-col justify-between hover:border-gray-300 transition-colors"
            >
              <div>
                {/* Icon Circle */}
                <div className="w-8 h-8 rounded-lg bg-[#EAF5EE] flex items-center justify-center mb-4">
                  {item.icon}
                </div>

                <h3 className="text-sm sm:text-base font-bold text-[#0D1C27] mb-1.5">
                  {item.title}
                </h3>

                <p className="text-xs text-[#5A6A78] leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div className="text-[11px] text-[#8A9BA8] pt-3 border-t border-gray-100 font-mono">
                {item.footnote}
              </div>
            </div>
          ))}

          {/* 8th Slot: cp2.png Direct Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-xs border border-gray-200/80 min-h-[180px] bg-white flex items-center justify-center">
            <Image
              src="/images/Cookie-Policy/cp2.png"
              alt="Person using laptop at coffee shop desk"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-6">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — WHAT THIS POLICY COVERS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            Plain definitions —{" "}
            <span className="text-[#0B6657]">only for what&apos;s actually used.</span>
          </h2>
          <p className="text-xs text-[#5A6A78] leading-relaxed mt-1">
            These describe technology types that may appear in the current registry. A definition here doesn&apos;t mean every type is in use — the inventory below is the record.
          </p>
        </div>

        {/* 7 Cards Stacked Vertically + cp18.png image at end */}
        <div className="flex flex-col gap-3.5">
          {definitions.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-gray-200/80 p-4 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="w-7 h-7 rounded-lg bg-[#EAF5EE] flex items-center justify-center mb-2.5">
                  {item.icon}
                </div>

                <h3 className="text-xs sm:text-sm font-bold text-[#0D1C27] mb-1">
                  {item.title}
                </h3>

                <p className="text-[11px] text-[#5A6A78] leading-relaxed mb-3">
                  {item.description}
                </p>
              </div>

              <div className="text-[9px] text-[#8A9BA8] pt-2.5 border-t border-gray-100 font-mono">
                {item.footnote}
              </div>
            </div>
          ))}

          {/* Mobile Image: cp18.png in slot 8 */}
          <div className="relative w-full rounded-2xl overflow-hidden shadow-xs border border-gray-200/80 aspect-[350/200] mt-1 bg-white">
            <Image
              src="/images/Cookie-Policy/cp18.png"
              alt="Person using laptop at coffee shop desk"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
