import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function PaymentSupportHero() {
  return (
    <section
      id="payment-support-hero"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Heading, Actions & Description */}
        <div className="lg:col-span-5 flex flex-col">
          {/* Kicker Header */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              PAYMENT PROTECTION · PAYMENT SUPPORT
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] mb-6">
            Understand the payment issue{" "}
            <span className="text-[#0E5A44]">
              before support changes anything.
            </span>
          </h1>

          {/* Subtitle Paragraph */}
          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-8 font-normal max-w-xl">
            ZoikoRum brings the current funding, release, payout, refund and
            billing context into one payment-support path — so you can see what
            is known, what is still processing, who owns the next step and what
            support is permitted to do.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 bg-[#0E5A44] hover:bg-[#0B4836] text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-xs"
            >
              <span>Get Payment Support</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center bg-white hover:bg-gray-50 border border-black/10 text-[#111827] text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-2xs"
            >
              Manage an Existing Engagement
            </a>
          </div>
        </div>

        {/* Right Column: Large Rounded Image with Floating Cards */}
        <div className="lg:col-span-7 relative w-full min-h-[460px] sm:min-h-[520px]">
          {/* Main Rounded Image Container */}
          <div className="absolute inset-0 rounded-[32px] overflow-hidden shadow-xl border border-black/5 bg-gray-200">
            <Image
              src="/images/pay/1.png"
              alt="Professional reviewing payment details on laptop at workspace"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Floating Dark Card (Bottom Left) */}
          <div className="absolute bottom-50 left-6 w-[58%] sm:w-[45%] bg-[#111827] text-white rounded-2xl p-5 shadow-2xl border border-white/10 z-20">
            <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-2">
              OWNER · NEXT ACTOR
            </span>
            <h3 className="text-sm sm:text-base font-bold text-white mb-1">
              Budget owner
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed font-normal">
              Release approval in Approval Workflows.
            </p>
          </div>

          {/* Floating Light Card (Bottom Right) */}
          <div className="absolute bottom-50 right-6 w-[58%] sm:w-[45%] bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-2xl border border-black/10 z-30">
            <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-2">
              PERMITTED · NEXT ACTION
            </span>
            <h3 className="text-sm sm:text-base font-bold text-[#111827] mb-1">
              Open the approval request
            </h3>
            <p className="text-xs text-[#6B7280] leading-relaxed font-normal">
              Support can route — not approve.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
