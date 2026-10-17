"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

export default function InsideFinanceAndAccounting() {
  const [activeCategory, setActiveCategory] = useState("Finance & Accounting");

  const categoriesPills = [
    "Strategy & Consulting",
    "Technology & AI",
    "Finance & Accounting",
    "Legal & Compliance",
    "Marketing & Growth",
    "Design & Creative",
    "People & HR",
    "Engineering & Architecture",
  ];

  const representativeNeeds = [
    "Bring in interim finance leadership",
    "Build a planning and forecasting model",
    "Prepare for an audit",
    "Support a transaction",
  ];

  const services = [
    {
      title: "CFO advisory",
      description: "Specific cfo advisory work within Finance & Accounting.",
    },
    {
      title: "FP&A",
      description: "Specific fp&a work within Finance & Accounting.",
    },
    {
      title: "Accounting",
      description: "Specific accounting work within Finance & Accounting.",
    },
    {
      title: "Audit support",
      description: "Specific audit support work within Finance & Accounting.",
    },
    {
      title: "Transactions",
      description: "Specific transactions work within Finance & Accounting.",
    },
  ];

  const relatedCategories = [
    {
      title: "Strategy & Consulting",
      subtitle: "Often paired with this work",
      bgColor: "bg-[#D9D5CB]",
    },
    {
      title: "Legal & Compliance",
      subtitle: "Adjacent discipline",
      bgColor: "bg-[#D9D5CB]",
    },
  ];

  return (
    <section
      id="category-detail"
      className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden"
    >
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Section Header & Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 mb-12">
          {/* Title Header */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#0A6660]"></span>
              <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
                CATEGORY DETAIL · PRODUCTION TEMPLATE
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.08]">
              Inside{" "}
              <span className="text-[#0A6660] font-semibold">
                Finance &amp; Accounting.
              </span>
            </h1>
          </div>

          {/* Discipline Pills Bar */}
          <div className="flex flex-wrap gap-2 max-w-xl lg:justify-end">
            {categoriesPills.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                    isActive
                      ? "bg-[#111827] text-white border-[#111827]"
                      : "bg-[#F7F5F0] text-[#555555] border-[#E6E2D8] hover:border-[#0A6660]/40"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Column: Hero Banner Image Card */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-[#E6E2D8] shadow-sm bg-[#0B0F17] flex flex-col justify-between p-8 sm:p-10 min-h-[560px] lg:min-h-[640px]">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/browse/20.png"
                alt="Finance & Accounting Hero"
                fill
                className="object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/60 to-transparent" />
            </div>

            {/* Breadcrumb Path */}
            <div className="relative z-10 font-mono text-[10px] text-[#A1A1AA] tracking-wider uppercase">
              Home &rsaquo; Marketplace &rsaquo; Browse Categories &rsaquo;
              Finance &amp; Accounting
            </div>

            {/* Banner Bottom Content */}
            <div className="relative z-10 flex flex-col gap-4 mt-auto">
              <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                Finance &amp; Accounting
              </h2>
              <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed max-w-md">
                Finance leadership, planning, accounting, audit-support and
                transaction expertise.
              </p>
              <div className="pt-2">
                <a
                  href="#"
                  className="inline-block bg-white hover:bg-neutral-100 text-[#0B0F17] text-xs font-semibold px-5 py-3 rounded-xl transition-all shadow-md"
                >
                  Browse services in this category
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Multi-Card Content Block */}
          <div className="lg:col-span-7 flex flex-col gap-6 w-full">
            {/* Top Row: Representative Needs & Trust Card */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 w-full">
              {/* Representative Needs */}
              <div className="sm:col-span-7 rounded-3xl p-6 sm:p-7 border border-[#E6E2D8] shadow-xs flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase font-semibold">
                    REPRESENTATIVE NEEDS
                  </span>
                  <div className="flex flex-col gap-3">
                    {representativeNeeds.map((need, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <Check className="w-3.5 h-3.5 text-[#0A6660] flex-shrink-0" />
                        <span className="text-xs text-[#333333] font-medium">
                          {need}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A6660] hover:underline"
                >
                  See related services
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Trust & Eligibility */}
              <div className="sm:col-span-5 bg-[#E1EEEB] rounded-3xl p-6 sm:p-7 border border-[#C5DFDC] shadow-xs flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[9px] text-[#0A6660] tracking-widest uppercase font-semibold">
                    TRUST &amp; ELIGIBILITY
                  </span>
                  <p className="text-xs text-[#333333] leading-relaxed font-medium">
                    Category membership &ne; professional verification.
                    Identity, credentials and eligibility are shown per
                    professional or firm &mdash; and jurisdiction may matter.
                  </p>
                </div>

                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A6660] hover:underline"
                >
                  Learn about verification
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Middle Section: Services in this category */}
            <div className=" rounded-3xl p-6 sm:p-8 border border-[#E6E2D8] shadow-xs flex flex-col gap-6">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase font-semibold">
                  SERVICES IN THIS CATEGORY
                </span>
                <span className="font-mono text-[9px] px-2.5 py-0.5 rounded bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] uppercase font-semibold">
                  APPROVED SERVICE MAPPING
                </span>
              </div>

              {/* 2-Column Grid of Services */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((srv, idx) => (
                  <div
                    key={idx}
                    className="bg-[#F3EFE6]/60 rounded-2xl p-5 border border-[#E6E2D8] flex flex-col justify-between gap-3 hover:bg-[#F3EFE6] transition-colors"
                  >
                    <div className="flex flex-col gap-1.5">
                      <h4 className="text-xs font-semibold text-[#1A1A1A]">
                        {srv.title}
                      </h4>
                      <p className="text-[11px] text-[#555555] leading-relaxed">
                        {srv.description}
                      </p>
                    </div>
                    <a
                      href="#"
                      className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#0A6660] hover:underline uppercase tracking-wider"
                    >
                      Browse service
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Row: Professionals CTA & Related Categories */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 w-full">
              {/* Professionals & Firms Dark Card */}
              <div className="sm:col-span-7 bg-[#0B0F17] rounded-3xl p-6 sm:p-7 text-white border border-[#1F2937] shadow-md flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[9px] text-[#36B3A8] tracking-widest uppercase font-semibold">
                    PROFESSIONALS &amp; FIRMS
                  </span>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                    Continue into Find Professionals with &ldquo;Finance &amp;
                    Accounting&rdquo; preserved. No invented counts &mdash; live
                    inventory only.
                  </p>
                </div>

                <div>
                  <a
                    href="#"
                    className="inline-block bg-white hover:bg-neutral-100 text-[#0B0F17] text-xs font-semibold px-5 py-2.5 rounded-xl transition-all"
                  >
                    Find professionals
                  </a>
                </div>
              </div>

              {/* Related Categories */}
              <div className="sm:col-span-5  rounded-3xl p-6 sm:p-7 border border-[#E6E2D8] shadow-xs flex flex-col gap-4">
                <span className="font-mono text-[9px] text-[#777777] tracking-widest uppercase font-semibold">
                  RELATED CATEGORIES
                </span>

                <div className="flex flex-col gap-3">
                  {relatedCategories.map((rel, rIdx) => (
                    <div key={rIdx} className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-xl ${rel.bgColor} flex-shrink-0`}
                      />
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-[#1A1A1A]">
                          {rel.title}
                        </span>
                        <span className="text-[10px] text-[#777777]">
                          {rel.subtitle}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Need Help Footer CTA Bar */}
            <div className=" rounded-3xl p-6 border border-[#E6E2D8] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                Need help choosing within Finance &amp; Accounting?
              </span>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href="#"
                  className="text-center w-full sm:w-auto bg-[#111827] hover:bg-[#1F2937] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all"
                >
                  Browse Services
                </a>
                <a
                  href="#"
                  className="text-center w-full sm:w-auto bg-white hover:bg-neutral-50 text-[#1A1A1A] border border-[#E6E2D8] text-xs font-semibold px-4 py-2.5 rounded-xl transition-all"
                >
                  Post a Requirement
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
