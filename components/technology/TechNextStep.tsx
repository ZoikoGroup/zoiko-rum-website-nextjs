import React from "react";
import Image from "next/image";
import Link from "next/link";

interface ActionLink {
  tag: string;
  label: string;
  href: string;
}

const ACTIONS: ActionLink[] = [
  {
    tag: "DISCOVER",
    label: "Find professionals →",
    href: "/find-professionals",
  },
  {
    tag: "DESCRIBE",
    label: "Post a requirement →",
    href: "/post-a-requirement",
  },
  {
    tag: "ORGANIZATIONS",
    label: "Enterprise Access →",
    href: "/enterprises",
  },
] as const;

export default function TechNextStep() {
  return (
    <section className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        {/* Main Banner Container */}
        <div className="relative overflow-hidden rounded-[32px] bg-gray-900 border border-black/5 shadow-lg">
          <div className="relative min-h-[420px] sm:min-h-[480px] lg:min-h-[500px]">
            {/* Background Image */}
            <Image
              src="/images/tech/24.png"
              alt="Team members discussing technology requirements"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              priority
            />

            {/* Dark Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent" />

            {/* Content Area */}
            <div className="relative z-10 flex min-h-[420px] sm:min-h-[480px] lg:min-h-[500px] flex-col justify-end p-6 sm:p-12 lg:p-14">
              {/* Kicker Header */}
              <div className="flex items-center gap-2 mb-3">
                <span className="w-4 h-[1.5px] bg-[#9ED6CF]" />
                <span className="font-mono text-[11px] font-semibold tracking-widest text-[#9ED6CF] uppercase">
                  NEXT STEP
                </span>
              </div>

              {/* Main Headline */}
              <h2 className="max-w-2xl text-3xl sm:text-4xl lg:text-[50px] font-semibold leading-[1.08] tracking-tight text-white mb-8">
                Clear scope. <br />
                <span className="text-[#9ED6CF]">Accountable delivery.</span>
              </h2>

              {/* Action Links Row */}
              <div className="grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
                {ACTIONS.map((action) => (
                  <Link
                    key={action.tag}
                    href={action.href}
                    className="group flex flex-col justify-between gap-1.5 rounded-2xl border border-white/15 bg-[#0F151B99] p-4 backdrop-blur-md transition-all duration-200 hover:bg-black/80"
                  >
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-gray-400">
                      {action.tag}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#9ED6CF] transition-colors">
                      {action.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Required Boundary Note Card */}
        <div className="rounded-2xl border border-black/10 bg-white p-5 sm:p-6 shadow-2xs">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#0A6660]">
            REQUIRED BOUNDARY
          </p>
          <p className="mt-2 text-xs sm:text-[12.5px] leading-relaxed text-[#374151]">
            ZoikoRum provides marketplace and professional-engagement
            infrastructure. The underlying technology service is delivered by
            the selected independent professional or firm. ZoikoRum does not
            guarantee professional performance, code quality, security, model
            accuracy, uptime, savings or delivery outcomes, and marketplace
            discovery does not itself authorize access to systems, source code,
            data, credentials or security testing. Skills, certifications,
            service availability, payment features and engagement workflows can
            vary by professional, firm, market and product configuration. The
            applicable live marketplace, current verification/evidence sources,
            signed engagement terms, system-owner authorization and governing
            policies are authoritative.
          </p>
        </div>
      </div>
    </section>
  );
}
