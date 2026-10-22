import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface ActionLink {
  category: string;
  label: string;
  href: string;
}

const ACTION_LINKS: ActionLink[] = [
  {
    category: "YOUR WORKSPACE",
    label: "Manage verification",
    href: "#",
  },
  {
    category: "LEARN",
    label: "How verification works",
    href: "#",
  },
  {
    category: "NEW HERE",
    label: "Become a Professional",
    href: "#",
  },
] as const;

export default function VerificationNextStepCallout() {
  return (
    <section className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Main Hero Container with Background Image */}
        <div className="relative w-full rounded-[32px] overflow-hidden min-h-[500px] sm:min-h-[540px] flex flex-col justify-between p-8 sm:p-12 lg:p-16 shadow-lg border border-black/5 bg-gray-900">
          {/* Background Image with Dark Gradient Overlay */}
          <Image
            src="/images/verify/16.png"
            alt="Team collaborating around desk"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent" />

          {/* Top/Center Content: Kicker & Main Title */}
          <div className="relative z-10 max-w-2xl flex flex-col">
            {/* Kicker Header */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
              <span className="text-xs font-semibold tracking-widest text-[#9ED6CF] uppercase font-mono">
                NEXT STEP
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] max-w-140 font-semibold tracking-tight text-white leading-[1.1] mb-6">
              Keep your professional trust signals{" "} <br />
              <span className="text-[#9ED6CF]">clear and current.</span>
            </h2>
          </div>

          {/* Bottom Action Cards Grid */}
          <div className="relative z-10 pt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
            {ACTION_LINKS.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="group flex flex-col justify-between bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/15 rounded-2xl p-5 transition-all duration-200 shadow-sm"
              >
                <span className="text-[10px] font-bold tracking-widest text-[#9ED6CF] uppercase font-mono mb-3 block">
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

        {/* Footer Legal / Trust Qualifier Box */}
        <div className="mt-8 w-full bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-bold tracking-widest text-[#6B717A] uppercase font-mono">
              LEGAL / TRUST QUALIFIER
            </span>
          </div>
          <p className="text-[11px] sm:text-xs text-[#6B7280] leading-relaxed font-normal">
            Verification describes defined checks and does not guarantee
            professional suitability, service quality, buyer selection,
            successful outcomes or universal eligibility.
          </p>
        </div>
      </div>
    </section>
  );
}
