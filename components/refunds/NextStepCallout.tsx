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
    category: "BUYERS",
    label: "Find Professionals",
    href: "#",
  },
  {
    category: "PROFESSIONALS",
    label: "Join ZoikoRum",
    href: "#",
  },
  {
    category: "ENTERPRISE",
    label: "Enterprise Access",
    href: "#",
  },
] as const;

export default function NextStepCallout(): React.JSX.Element {
  return (
    <section className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Main Banner Container with Background Image */}
        <div className="relative w-full rounded-[32px] overflow-hidden min-h-[500px] sm:min-h-[540px] flex flex-col justify-between p-8 sm:p-12 lg:p-16 shadow-lg border border-black/5 bg-gray-900">
          {/* Background Image with Dark Gradient Overlay */}
          <Image
            src="/images/refund/20.png"
            alt="Professionals collaborating in modern office workspace"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

          {/* Top/Center Content: Kicker, Title, Subtitle */}
          <div className="relative z-10 max-w-xl flex flex-col">
            {/* Kicker */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
              <span className="text-xs font-semibold tracking-widest text-[#9ED6CF] uppercase font-mono">
                NEXT STEPS
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-6">
              Engage with clarity —{" "}
              <span className="text-[#9ED6CF]">even when plans change.</span>
            </h2>

            {/* Subtitle Paragraph */}
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
              Find the right professional, join as one, or govern engagements
              across your organization.
            </p>
          </div>

          {/* Bottom Action Cards Grid */}
          <div className="relative z-10 pt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
            {ACTION_LINKS.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="group flex flex-col justify-between bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/15 rounded-2xl p-5 transition-all duration-200 shadow-sm"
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

        {/* Footer Legal Disclaimer */}
        <div className="mt-8 text-center max-w-2xl px-4">
          <p className="text-[11px] text-[#9CA3AF] leading-relaxed font-normal">
            Cancellation/refund rights, amounts, timing, provider roles, fees
            and availability vary by engagement, program and jurisdiction.
            ZoikoRum does not provide legal advice or promise a refund.
          </p>
        </div>
      </div>
    </section>
  );
}
