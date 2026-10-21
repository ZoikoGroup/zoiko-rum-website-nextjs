import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface ActionLink {
  kicker: string;
  label: string;
  href: string;
}

const ACTION_LINKS: ActionLink[] = [
  {
    kicker: "START",
    label: "Post a Requirement",
    href: "#",
  },
  {
    kicker: "ORGANIZATIONS",
    label: "Enterprise Access",
    href: "#",
  },
  {
    kicker: "HELP",
    label: "Payment Support",
    href: "#",
  },
] as const;

export default function NextStepCallout(): React.JSX.Element {
  return (
    <section
      id="fees"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        {/* Main Hero Callout Box with Image Background */}
        <div className="relative w-full rounded-[32px] overflow-hidden min-h-[480px] sm:min-h-[520px] flex flex-col justify-between p-8 sm:p-12 lg:p-16 shadow-md border border-black/5">
          {/* Background Image with Dark Overlay */}
          <Image
            src="/images/fund/18.png"
            alt="Team collaborating at work desk"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F151BE0] via-[#0F151B8C] to-[#0F151B33] backdrop-brightness-90" />

          {/* Top/Middle Text Content */}
          <div className="relative z-10 max-w-2xl">
            {/* Header Kicker */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
              <span className="text-xs font-semibold tracking-widest text-[#9ED6CF] uppercase font-mono">
                NEXT STEP
              </span>
            </div>

            {/* Title */}
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-white leading-[1.1] mb-6">
              Clearer milestone funding{" "}
              <span className="text-[#9ED6CF]">
                before work and money depend on it.
              </span>
            </h2>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-gray-200 leading-relaxed max-w-xl font-normal">
              Keep scope, authority, payment execution and evidence connected to
              the engagement.
            </p>
          </div>

          {/* Bottom Interactive Action Cards Grid */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 max-w-3xl gap-4 pt-12">
            {ACTION_LINKS.map((action, index) => (
              <a
                key={index}
                href={action.href}
                className="group bg-[#0F151B80] hover:bg-black/60 border border-white/25 rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between"
              >
                <span className="text-[10px] font-bold tracking-widest text-[#9ED6CF] uppercase font-mono mb-2 block">
                  {action.kicker}
                </span>
                <div className="flex items-center justify-between text-white font-bold text-base sm:text-lg group-hover:text-[#9ED6CF] transition-colors">
                  <span>{action.label}</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Boundary Disclaimer Box */}
        <div className="bg-white rounded-2xl border border-black/5 p-6 sm:p-8 shadow-xs">
          <span className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase font-mono block mb-2">
            BOUNDARY
          </span>
          <p className="text-xs text-[#6B7280] leading-relaxed font-normal">
            ZoikoRum provides marketplace and engagement infrastructure.
            Milestone funding features, payment providers, funding methods,
            fees, settlement behavior and availability can vary by market,
            program and engagement configuration. A Funding confirmed state
            reflects the authoritative payment flow for the applicable milestone
            obligation; it does not itself mean work has been accepted, payment
            has been released, a professional has been paid, or a universal
            payment/refund guarantee exists. The applicable signed-in flow and
            governing terms are authoritative for the current engagement.
          </p>
        </div>
      </div>
    </section>
  );
}
