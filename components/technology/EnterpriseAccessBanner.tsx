import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

interface EnterpriseFeature {
  text: string;
}

const ENTERPRISE_FEATURES: EnterpriseFeature[] = [
  { text: "Procurement, policy and approvals where implemented." },
  { text: "Identity/integration and security review routes." },
  { text: "Source-linked evidence for audit and reporting." },
] as const;

export default function EnterpriseAccessBanner() {
  return (
    <section className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-7xl mx-auto">
        {/* Banner Card Container with Background Image */}
        <div className="relative w-full rounded-[36px] overflow-hidden min-h-[420px] sm:min-h-[460px] p-6 sm:p-10 lg:p-12 shadow-xl border border-black/10 bg-gray-900 flex items-center">
          {/* Background Image */}
          <Image
            src="/images/tech/16.png"
            alt="Enterprise governance and workspace environment"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
            priority
          />

          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />

          {/* Grid Content Overlay */}
          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center justify-between">
            {/* Left Side: Kicker, Headline, Action Button */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-4 h-[1.5px] bg-[#0A6660]" />
                <span className="text-[11px] font-bold tracking-widest text-[#9ED6CF] uppercase font-mono">
                  ENTERPRISE ACCESS
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[54px] max-w-110 font-semibold tracking-tight text-white leading-[1.08] mb-8">
                Govern external technology services{" "}
                <span className="text-[#9ED6CF]">at organization scale.</span>
              </h2>

              <Link
                href="/enterprises"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#111827] text-xs font-bold px-6 py-3.5 rounded-xl transition-colors shadow-xs"
              >
                Explore Enterprise Access
              </Link>
            </div>

            {/* Right Side: Floating Feature Pills */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {ENTERPRISE_FEATURES.map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-[#0F151B99] backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-center gap-3 text-white"
                >
                  <Check className="w-4 h-4 text-[#9ED6CF] shrink-0" />
                  <span className="text-xs sm:text-sm font-medium leading-relaxed">
                    {feature.text}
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
