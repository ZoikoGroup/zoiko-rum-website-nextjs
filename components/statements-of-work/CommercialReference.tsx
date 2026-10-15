"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function CommercialReference() {
  const [activeTab, setActiveTab] = useState<
    "Current" | "Needs refresh" | "Material change"
  >("Current");

  return (
    <section className="bg-white text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              COMMERCIAL REFERENCE & PAYMENT RELATIONSHIP
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-200 leading-[1.1]">
            Commercial context,{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              referenced — not recalculated.
            </span>
          </h1>
        </div>

        {/* Content Layout: Left Interactive Card & Right Bullets + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
          {/* Left Column: Commercial Reference Component Card */}
          <div className="lg:col-span-6 bg-[#F7F5F0] rounded-3xl overflow-hidden border border-[#E6E2D8] shadow-sm flex flex-col">
            {/* Top Bar with Title and Status Tabs */}
            <div className="p-6 pb-4">
              <h3 className="text-sm font-semibold text-[#1A1A1A] mb-4">
                Commercial reference · SOW v4
              </h3>

              {/* Status Switcher Tabs */}
              <div className="bg-[#EAE6DD] p-1 rounded-full inline-flex items-center gap-1 border border-[#E2DDD3]">
                {(["Current", "Needs refresh", "Material change"] as const).map(
                  (tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-150 ${
                        activeTab === tab
                          ? "bg-white text-[#1A1A1A] shadow-sm"
                          : "text-[#6B7280] hover:text-[#1A1A1A]"
                      }`}
                    >
                      {tab}
                    </button>
                  ),
                )}
              </div>
            </div>

            {/* Bottom Inner Card Details */}
            <div className="m-3 p-6 bg-white rounded-2xl border border-[#E6E2D8] shadow-sm flex flex-col gap-4 font-sans text-xs">
              {/* Row 1 */}
              <div className="flex items-center justify-between py-1">
                <span className="text-[#6B7280]">Model</span>
                <span className="text-[#1A1A1A] font-semibold">
                  [Approved commercial model]
                </span>
              </div>
              <div className="w-full h-[1px] border-b border-dashed border-[#EAE6DD]"></div>

              {/* Row 2 */}
              <div className="flex items-center justify-between py-1">
                <span className="text-[#6B7280]">Amount / rate</span>
                <span className="text-[#1A1A1A] font-semibold">
                  [From Pricing]
                </span>
              </div>
              <div className="w-full h-[1px] border-b border-dashed border-[#EAE6DD]"></div>

              {/* Row 3 */}
              <div className="flex items-center justify-between py-1">
                <span className="text-[#6B7280]">Currency</span>
                <span className="text-[#1A1A1A] font-semibold">[Currency]</span>
              </div>
              <div className="w-full h-[1px] border-b border-dashed border-[#EAE6DD]"></div>

              {/* Row 4 */}
              <div className="flex items-center justify-between py-1">
                <span className="text-[#6B7280]">Payment protection</span>
                <a
                  href="#"
                  className="text-[#0A6660] font-semibold hover:underline"
                >
                  Applicable program & terms
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Bullets and Image */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full gap-8">
            {/* Feature Bullet Points */}
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4 pb-4 border-b border-[#EAE6DD]">
                <Check className="w-4 h-4 text-[#0A6660] mt-0.5 flex-shrink-0" />
                <p className="text-sm text-[#555555] leading-relaxed">
                  Shown only when you are authorized and the source is current.
                </p>
              </div>

              <div className="flex items-start gap-4 pb-4 border-b border-[#EAE6DD]">
                <Check className="w-4 h-4 text-[#0A6660] mt-0.5 flex-shrink-0" />
                <p className="text-sm text-[#555555] leading-relaxed">
                  Rates, amounts and currency reference Pricing/Payments{" "}
                  <span className="text-[#1A1A1A]">—</span> the SOW never
                  calculates fees or tax.
                </p>
              </div>

              <div className="flex items-start gap-4 pb-4 border-b border-[#EAE6DD]">
                <Check className="w-4 h-4 text-[#0A6660] mt-0.5 flex-shrink-0" />
                <p className="text-sm text-[#555555] leading-relaxed">
                  Payment protection is a neutral link to the applicable program{" "}
                  <span className="text-[#1A1A1A]">—</span> never universal
                  escrow.
                </p>
              </div>
            </div>

            {/* Bottom Image Card */}
            <div className="relative rounded-3xl overflow-hidden aspect-[16/8] w-full bg-neutral-100 shadow-sm border border-[#E6E2D8]">
              <Image
                src="/images/statement/23.png"
                alt="Commercial reference workspace discussion"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
