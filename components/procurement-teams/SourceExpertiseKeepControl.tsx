import React from "react";
import Image from "next/image";

export default function SourceExpertiseKeepControl() {
  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col items-center">
        {/* Main Banner Container with Image Background */}
        <div className="relative rounded-[2.5rem] overflow-hidden border border-[#E6E2D8] shadow-2xl w-full bg-[#0B0F17] p-8 sm:p-12 lg:p-16 flex flex-col justify-between min-h-[440px] lg:min-h-[480px]">
          {/* Background Image with Gradient Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/pro/18.png"
              alt="Source expertise keep control procurement workspace"
              fill
              className="object-cover opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F151BE0] via-[#0F151B8C] to-[#0F151B33]" />
          </div>

          {/* Content Layer */}
          <div className="relative z-10 max-w-2xl flex flex-col gap-6 my-auto">
            {/* Top Section Tag */}
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#36B3A8]"></span>
              <span className="text-[#36B3A8] text-xs font-semibold tracking-[0.2em] uppercase">
                GET STARTED
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.08]">
              Source expertise.{" "}
              <span className="text-[#9ED6CF] block">Keep control.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm text-[#9CA3AF] max-w-xl leading-relaxed">
              See how governed sourcing works for your procurement team.
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-4 flex-wrap pt-4">
              <a
                href="#"
                className="bg-white hover:bg-neutral-100 text-[#0B0F17] text-xs font-semibold px-6 py-3.5 rounded-xl transition-all shadow-md"
              >
                Request a Demo
              </a>
              <a
                href="#"
                className="bg-transparent hover:bg-white/10 text-white border border-white/20 text-xs font-semibold px-6 py-3.5 rounded-xl transition-all"
              >
                Enterprise Access
              </a>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer Footnote */}
        <p className="text-[11px] text-[#777777] text-center max-w-xl mt-10 leading-relaxed">
          Verification, professional eligibility, payment mechanisms and other
          capabilities can vary by service, program and jurisdiction. No ERP,
          purchase-order or invoice-processing replacement is implied.
        </p>
      </div>
    </section>
  );
}
