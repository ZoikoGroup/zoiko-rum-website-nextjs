import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function TechnologySolutionsHero() {
  return (
    <section className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-[1440px] mx-auto">
        {/* Main Background Container with Image & Gradient Overlay */}
        <div className="relative w-full rounded-[36px] overflow-hidden min-h-[620px] sm:min-h-[660px] lg:min-h-[700px] p-6 sm:p-10 lg:p-12 shadow-xl border border-black/10 bg-gray-900 flex items-center">
          {/* Background Image */}
          <Image
            src="/images/tech/1.png"
            alt="Laptop and workstation desk surface representing technology solutions"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
            priority
          />

          {/* Custom Linear Gradient Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, #0B1218EB 0%, #0B1218B8 35%, #0B121840 70%, #0B121873 100%)",
            }}
          />

          {/* Foreground Grid Layout */}
          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Card Overlay (#F6F4EFF5) */}
            <div className="lg:col-span-6 bg-[#F6F4EFF5] backdrop-blur-md rounded-[32px] p-7 sm:p-10 lg:p-11 border border-black/10 shadow-2xl flex flex-col justify-between">
              <div>
                {/* Section Kicker */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
                  <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                    SOLUTIONS · TECHNOLOGY
                  </span>
                </div>

                {/* Main Heading */}
                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-[#111827] leading-[1.08] mb-6">
                  Technology expertise for products, platforms and systems that
                  need{" "}
                  <span className="text-[#0E5A44]">accountable delivery.</span>
                </h1>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#4B5563] font-normal leading-relaxed mb-8">
                  Find independent technology professionals and firms across
                  source-approved areas such as software, AI/ML, data, cloud,
                  product and cybersecurity. Compare visible trust evidence,
                  define the work clearly, and carry approved engagements into
                  contracts, delivery, payment and records.
                </p>

                {/* Call To Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 mb-8">
                  <Link
                    href="/find-professionals?category=technology"
                    className="inline-flex items-center justify-center gap-2 bg-[#0E5A44] hover:bg-[#0B4836] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs"
                  >
                    <span>Find Technology Professionals</span>
                    <span>→</span>
                  </Link>

                  <Link
                    href="/post-a-requirement"
                    className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-[#111827] border border-black/10 text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-2xs"
                  >
                    Post a Technology Requirement
                  </Link>
                </div>
              </div>

              {/* Bottom Footer Note with Top Dashed Divider */}
              <div className="pt-4 border-t border-dashed border-black/15">
                <p className="text-[10px] font-mono text-[#6B7280] leading-tight">
                  Source-backed profiles · Explainable verification · Clear
                  scope · Governed records
                </p>
              </div>
            </div>

            {/* Right Side Overlay Points with Dashed Lines */}
            <div className="lg:col-span-6 relative h-[480px] hidden lg:block pointer-events-none">
              {/* SVG Dashed Connecting Lines */}
              <svg className="absolute inset-0 w-full h-full z-0 overflow-visible">
                {/* Horizontal & Vertical Line Sets connecting tags */}
                {/* SOFTWARE to AI/ML */}
                <line
                  x1="160"
                  y1="50"
                  x2="160"
                  y2="120"
                  stroke="#0E5A44"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  opacity="0.6"
                />
                <line
                  x1="160"
                  y1="120"
                  x2="360"
                  y2="120"
                  stroke="#0E5A44"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  opacity="0.6"
                />

                {/* DATA to CLOUD */}
                <line
                  x1="120"
                  y1="210"
                  x2="320"
                  y2="210"
                  stroke="#0E5A44"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  opacity="0.6"
                />

                {/* PRODUCT to CYBERSECURITY */}
                <line
                  x1="180"
                  y1="330"
                  x2="420"
                  y2="330"
                  stroke="#0E5A44"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  opacity="0.6"
                />
                <line
                  x1="180"
                  y1="330"
                  x2="180"
                  y2="400"
                  stroke="#0E5A44"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  opacity="0.6"
                />
                <line
                  x1="180"
                  y1="400"
                  x2="100"
                  y2="400"
                  stroke="#0E5A44"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  opacity="0.6"
                />
              </svg>

              {/* Tag 1: SOFTWARE */}
              <div className="absolute top-[35px] left-[100px] z-10 flex items-center gap-2 bg-[#0F151B99] backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0E5A44]" />
                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                  SOFTWARE
                </span>
              </div>
              <span className="absolute top-[48px] left-[157px] w-2 h-2 rounded-full bg-[#9ED6CF] z-20" />

              {/* Tag 2: AI/ML */}
              <div className="absolute top-[105px] left-[270px] z-10 flex items-center gap-2 bg-[#0F151B99] backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0E5A44]" />
                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                  AI/ML
                </span>
              </div>
              <span className="absolute top-[117px] left-[357px] w-2 h-2 rounded-full bg-[#9ED6CF] z-20" />

              {/* Tag 3: DATA */}
              <div className="absolute top-[195px] left-[50px] z-10 flex items-center gap-2 bg-[#0F151B99] backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0E5A44]" />
                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                  DATA
                </span>
              </div>

              {/* Tag 4: CLOUD */}
              <div className="absolute top-[230px] left-[320px] z-10 flex items-center gap-2 bg-[#0F151B99] backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0E5A44]" />
                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                  CLOUD
                </span>
              </div>
              <span className="absolute top-[207px] left-[317px] w-2 h-2 rounded-full bg-[#9ED6CF] z-20" />

              {/* Tag 5: PRODUCT */}
              <div className="absolute top-[315px] left-[100px] z-10 flex items-center gap-2 bg-[#0F151B99] backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0E5A44]" />
                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                  PRODUCT
                </span>
              </div>
              <span className="absolute top-[327px] left-[177px] w-2 h-2 rounded-full bg-[#9ED6CF] z-20" />

              {/* Tag 6: CYBERSECURITY */}
              <div className="absolute top-[385px] left-[310px] z-10 flex items-center gap-2 bg-[#0F151B99] backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0E5A44]" />
                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                  CYBERSECURITY
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
