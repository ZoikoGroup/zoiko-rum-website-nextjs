import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface ImpactRow {
  label: string;
  value: string;
}

const IMPACT_ROWS: ImpactRow[] = [
  { label: "Milestones affected", value: "M3, M4 · not started" },
  { label: "Accepted work", value: "M1, M2 · unchanged" },
  { label: "Refund relevance", value: "Review required" },
  { label: "Approval", value: "Budget owner" },
] as const;

export default function RefundCancellationHero(): React.JSX.Element {
  return (
    <section
      id="refunds"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Heading, Actions & Legal Disclaimers */}
        <div className="lg:col-span-6 flex flex-col">
          {/* Kicker Header */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              PAYMENT PROTECTION · REFUND & CANCELLATION
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] leading-[1.1] mb-6">
            Clear cancellation and refund handling{" "}
            <span className="text-[#0E5A44]">when an engagement changes.</span>
          </h1>

          {/* Subtitle Paragraph */}
          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-8 font-normal max-w-xl">
            ZoikoRum connects cancellation and refund handling to the governing
            contract, delivery state, payment state, approvals and dispute
            status. Applicable outcomes depend on the engagement terms,
            supported market and approved payment configuration.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 bg-[#0E5A44] hover:bg-[#0B4836] text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs"
            >
              <span>Review Refund & Cancellation Process</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center bg-white hover:bg-gray-50 border border-black/10 text-[#111827] text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-2xs"
            >
              Manage an Existing Engagement
            </a>
          </div>

          {/* Secondary Link */}
          <div className="mb-10">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#0E5A44] transition-colors group"
            >
              <span>Enterprise Payment Controls</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0E5A44] group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Divider line & Disclaimer */}
          <div className="pt-6 border-t border-black/10">
            <p className="text-[11px] text-[#9CA3AF] leading-normal max-w-md">
              Cancellation/refund rights, amounts, timing, provider roles, fees
              and availability vary by engagement, program and jurisdiction.
            </p>
          </div>
        </div>

        {/* Right Column: Multi-Image Collage with Floating Demo Card */}
        <div className="lg:col-span-6 relative w-full min-h-[500px] sm:min-h-[560px]">
          {/* Main Large Image (Top Right) */}
          <div className="absolute top-0 right-0 w-[80%] sm:w-[75%] aspect-[4/3] rounded-3xl overflow-hidden shadow-md border border-black/5 bg-gray-200 z-10">
            <Image
              src="/images/refund/2.png"
              alt="Professional happy with financial refund state"
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 40vw"
              className="object-cover"
            />
          </div>

          {/* Top Left Floating Small Image */}
          <div className="absolute top-12 left-0 w-[50%] sm:w-[48%] aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border-2 border-white bg-gray-100 z-20">
            <Image
              src="/images/refund/1.png"
              alt="Person using laptop at desk"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
          </div>

          {/* Bottom Right Small Image */}
          <div className="absolute bottom-0 right-4 w-[52%] sm:w-[50%] aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-black/5 bg-gray-100 z-10">
            <Image
              src="/images/refund/3.png"
              alt="Technician reviewing computer board"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
          </div>

          {/* Floating Impact Preview Card (Center-Left) */}
          <div className="absolute top-[48%] sm:top-[75%] left-2 sm:left-[-50px] w-[85%] sm:w-[60%] bg-white/95 backdrop-blur-md rounded-2xl p-5 sm:p-6 shadow-xl border border-black/10 z-30 transform -translate-y-1/2">
            {/* Card Header */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono">
                IMPACT PREVIEW · EXAMPLE
              </span>
              <span className="bg-[#F5ECE0] text-[#855B14] border border-[#EAD3B9] text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase font-mono">
                DEMO
              </span>
            </div>

            {/* Title */}
            <h3 className="text-sm sm:text-base font-bold text-[#111827] mb-4">
              Cancel remaining scope
            </h3>

            {/* Impact Rows */}
            <div className="flex flex-col divide-y divide-black/5">
              {IMPACT_ROWS.map((row, index) => (
                <div
                  key={index}
                  className="py-2.5 flex items-center justify-between text-xs"
                >
                  <span className="text-[#6B7280] font-normal">
                    {row.label}
                  </span>
                  <span className="font-semibold text-[#111827]">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
