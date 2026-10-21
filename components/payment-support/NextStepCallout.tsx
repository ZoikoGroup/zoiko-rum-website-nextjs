import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface ActionLink {
  label: string;
  category: string;
  href: string;
}

const ACTION_LINKS: ActionLink[] = [
  {
    category: "HELP NOW",
    label: "Get Payment Support",
    href: "#",
  },
  {
    category: "YOUR ENGAGEMENT",
    label: "Manage an Engagement",
    href: "#",
  },
  {
    category: "ORGANIZATIONS",
    label: "Enterprise Access",
    href: "#",
  },
] as const;

export default function NextStepCallout() {
  return (
    <section className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Main Banner Container with Background Image */}
        <div className="relative w-full rounded-[32px] overflow-hidden min-h-[500px] sm:min-h-[540px] flex flex-col justify-between p-8 sm:p-12 lg:p-16 shadow-lg border border-black/5 bg-gray-900">
          {/* Background Image with Dark Gradient Overlay */}
          <Image
            src="/images/pay/22.png"
            alt="Colleagues collaborating at team desk"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent" />

          {/* Top/Center Content: Kicker, Title */}
          <div className="relative z-10 max-w-2xl flex flex-col">
            {/* Kicker */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
              <span className="text-xs font-semibold tracking-widest text-[#9ED6CF] uppercase font-mono">
                NEXT STEP
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-white leading-[1.1] mb-6">
              Clearer payment support{" "}
              <span className="text-[#9ED6CF]">
                without hidden financial authority.
              </span>
            </h2>
          </div>

          {/* Bottom Action Cards Grid */}
          <div className="relative z-10 pt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
            {ACTION_LINKS.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="group flex flex-col justify-between bg-[#0F151B80] hover:bg-black/60 border border-white/15 rounded-2xl p-5 transition-all duration-200 shadow-sm"
              >
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase font-mono mb-3 block">
                  {link.category}
                </span>
                <div className="flex items-center justify-between text-white text-sm font-semibold">
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#9ED6CF] group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Footer Legal / Boundary Disclaimer Box */}
        <div className="mt-8 w-full bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-[1.5px] bg-[#9ED6CF]" />
            <span className="text-[10px] font-bold tracking-widest text-[#9ED6CF] uppercase font-mono">
              BOUNDARY
            </span>
          </div>
          <p className="text-[11px] sm:text-xs text-[#6B7280] leading-relaxed font-normal">
            ZoikoRum provides marketplace and engagement infrastructure. Payment
            support, provider role, payment methods, settlement, payout,
            refunds, fees, remediation options and support availability can vary
            by market, program and engagement configuration. A support case does
            not itself change a financial state or create a guarantee of
            payment, refund, recovery, timing or legal outcome. The applicable
            signed-in flow, authoritative payment source and governing terms
            control the current engagement.
          </p>
        </div>
      </div>
    </section>
  );
}
