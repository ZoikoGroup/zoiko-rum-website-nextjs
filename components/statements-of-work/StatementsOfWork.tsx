import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function StatementsOfWork() {
  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-center font-sans antialiased overflow-hidden">
      {/* Top Tag */}
      <div className="flex items-center gap-3 mb-6">
        <span className="w-6 h-[1px] bg-[#1B5E44]"></span>
        <span className="text-[#1B5E44] text-xs font-semibold tracking-[0.2em] uppercase">
          STATEMENTS OF WORK
        </span>
        <span className="w-6 h-[1px] bg-[#1B5E44]"></span>
      </div>

      {/* Main Heading */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-center tracking-tight max-w-5xl leading-[1.1] mb-6">
        Define the work clearly.{" "}
        <span className="text-[#0A6660] font-semibold">
          Keep every material change visible.
        </span>
      </h1>

      {/* Subtitle */}
      <p className="text-[#555555] text-center text-base sm:text-lg max-w-2xl mb-10 leading-relaxed">
        Structure professional-services scope, deliverables, responsibilities,
        assumptions and acceptance context in a versioned statement of work that
        stays connected to the governed engagement.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-20">
        <a
          href="#"
          className="inline-flex items-center gap-2 bg-[#0A6660] hover:bg-[#083826] text-white text-sm font-medium px-6 py-3.5 rounded-xl transition-all duration-200 shadow-sm"
        >
          See the SOW workflow
          <ArrowRight className="w-4 h-4" />
        </a>
        <a
          href="#"
          className="inline-flex items-center justify-center bg-white hover:bg-black/5 text-[#1A1A1A] border border-[#D1D1C7] text-sm font-medium px-6 py-3.5 rounded-xl transition-all duration-200"
        >
          Explore the SOW structure
        </a>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl w-full">
        {/* Card 1 */}
        <div className="relative group rounded-2xl overflow-hidden aspect-[4/3]">
          <Image
            src="/images/statement/4.png"
            alt="Agreed Scope"
            fill
            className="object-cover"
          />
          <div className="absolute bottom-4 left-4 z-10">
            <span className="bg-black/40 backdrop-blur-md text-white/90 text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded uppercase">
              Agreed Scope
            </span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="relative group rounded-2xl overflow-hidden aspect-[4/3]">
          <Image
            src="/images/statement/5.png"
            alt="Clear Workspace"
            fill
            className="object-cover transition-transform"
          />
          <div className="absolute bottom-4 left-4 z-10">
            <span className="bg-black/40 backdrop-blur-md text-white/90 text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded uppercase">
              Clear Workspace
            </span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="relative group rounded-2xl overflow-hidden aspect-[4/3]">
          <Image
            src="/images/statement/6.png"
            alt="Shared Review"
            fill
            className="object-cover"
          />
          <div className="absolute bottom-4 left-4 z-10">
            <span className="bg-black/40 backdrop-blur-md text-white/90 text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded uppercase">
              Shared Review
            </span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="relative group rounded-2xl overflow-hidden aspect-[4/3]">
          <Image
            src="/images/statement/7.png"
            alt="Connected Record"
            fill
            className="object-cover"
          />
          <div className="absolute bottom-4 left-4 z-10">
            <span className="bg-black/40 backdrop-blur-md text-white/90 text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded uppercase">
              Connected Record
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
