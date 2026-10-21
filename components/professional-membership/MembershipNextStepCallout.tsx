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
    category: "EXPLORE",
    label: "View membership options",
    href: "#",
  },
  {
    category: "MEMBERS",
    label: "Manage my membership",
    href: "#",
  },
  {
    category: "NEW HERE",
    label: "Become a Professional",
    href: "#",
  },
] as const;

export default function MembershipNextStepCallout() {
  return (
    <section className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Banner Container with fixed aspect ratio / min-height */}
        <div className="relative w-full rounded-[32px] overflow-hidden min-h-[420px] sm:min-h-[480px] lg:min-h-[520px] flex flex-col justify-end p-6 sm:p-10 lg:p-12 shadow-lg border border-black/5 bg-gray-900">
          {/* Background Image with Dark Overlay */}
          <Image
            src="/images/verify/16.png"
            alt="Team collaborating at office desk"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F151BE0] via-[#0F151B8C] to-[#0F151B33]" />

          {/* Bottom-Anchored Content Group */}
          <div className="relative z-10 max-w-3xl flex flex-col justify-end">
            {/* Kicker Header */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
              <span className="text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase font-mono">
                NEXT STEP
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] max-w-xl font-semibold tracking-tight text-white leading-[1.15] mb-8 max-w-2xl">
              Choose the membership{" "}
              <span className="text-[#9ED6CF]">that fits how you work.</span>
            </h2>

            {/* Bottom 3 Action Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
              {ACTION_LINKS.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="group flex flex-col justify-between bg-[#0F151B99] hover:bg-black/80 border border-white/15 rounded-2xl p-4 transition-all duration-200 shadow-xs"
                >
                  <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase font-mono mb-2 block">
                    {link.category}
                  </span>
                  <div className="flex items-center justify-between text-white text-xs sm:text-sm font-semibold">
                    <span>{link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
