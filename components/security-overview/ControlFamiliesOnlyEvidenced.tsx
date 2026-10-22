import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ControlFamilyCard {
  title: string;
  description: string;
  restrictedDetail: string;
  calloutText: string;
  imageSrc: string;
  imageAlt: string;
}

interface IntegrationRow {
  label: string;
  description: string;
  linkText: string;
  href: string;
}

const CONTROL_CARDS: ControlFamilyCard[] = [
  {
    title: "Application security",
    description:
      "Approved SDLC / security-testing statement with evidence reference where available.",
    restrictedDetail:
      "Findings, exploit detail, internal repos, scanner config.",
    calloutText: "No invented testing cadence or tools.",
    imageSrc: "/images/sec/4.png",
    imageAlt: "Laptop and workstation on office desk",
  },
  {
    title: "Platform security",
    description:
      "Approved isolation, hardening or runtime statement where supported.",
    restrictedDetail: "Network topology, hostnames, control-plane detail.",
    calloutText: 'No "zero trust" claim unless evidenced.',
    imageSrc: "/images/sec/5.png",
    imageAlt: "Modern office conference space",
  },
  {
    title: "Dependency & supply chain",
    description: "Build provenance controls where supported.",
    restrictedDetail: "Internal package inventory, detection thresholds.",
    calloutText: "No SBOM availability claim unless confirmed.",
    imageSrc: "/images/sec/6.png",
    imageAlt: "Developer coding on laptop",
  },
  {
    title: "Secrets & keys",
    description: "High-level protection only if approved.",
    restrictedDetail: "Keys, secret locations, rotation configuration.",
    calloutText: "No KMS/HSM/provider/rotation claim without source.",
    imageSrc: "/images/sec/7.png",
    imageAlt: "Interior office setting with lamp",
  },
  {
    title: "Environment separation",
    description: "Explained only where implementation evidence exists.",
    restrictedDetail: "Internal environment naming and topology.",
    calloutText: "No assumed prod/non-prod isolation claim.",
    imageSrc: "/images/sec/8.png",
    imageAlt: "Clean architectural room interior",
  },
  {
    title: "Secure change & deployment",
    description: "Approved control/process summary.",
    restrictedDetail: "Internal change records, pipeline detail.",
    calloutText: "No invented review/approval cadence.",
    imageSrc: "/images/sec/9.png",
    imageAlt: "Tablet device on wooden desk near cup of tea",
  },
] as const;

const INTEGRATION_ROWS: IntegrationRow[] = [
  {
    label: "API authentication",
    description: "High-level, source-approved model and access boundary.",
    linkText: "API Documentation",
    href: "/docs/api-auth",
  },
  {
    label: "Authorization scopes",
    description:
      "Least-privilege, scoped access — where the source supports it.",
    linkText: "Developer Overview",
    href: "/docs/developer-overview",
  },
  {
    label: "Webhooks & callbacks",
    description:
      "Validation and replay/idempotency principles only if approved.",
    linkText: "Webhooks",
    href: "/docs/webhooks",
  },
  {
    label: "Integration data",
    description: "Minimized and permissioned data exchange.",
    linkText: "Data Protection",
    href: "/data-protection",
  },
] as const;

export default function ControlFamiliesOnlyEvidenced() {
  return (
    <section
      id="control-families"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                APPLICATION & PLATFORM SECURITY
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-2xl">
              Control families{" "}
              <span className="text-[#0E5A44]">— only where evidenced.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Public-safe explanation only. Sensitive architecture stays
            restricted, and nothing is implied that isn't evidenced.
          </p>
        </div>

        {/* Top 6 Control Family Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {CONTROL_CARDS.map((card, index) => (
            <div
              key={index}
              className="bg-[#FFFFFF] rounded-[28px] overflow-hidden border border-black/10 shadow-2xs flex flex-col justify-between"
            >
              <div>
                {/* Image Header */}
                <div className="relative w-full aspect-[26/9] bg-gray-200">
                  <Image
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>

                {/* Card Content Body */}
                <div className="p-6">
                  <h3 className="text-base font-bold text-[#111827] mb-2">
                    {card.title}
                  </h3>

                  <p className="text-xs text-[#374151] leading-relaxed mb-4">
                    {card.description}
                  </p>

                  <div className="text-[10px] text-[#6B7280] font-mono leading-relaxed mb-4">
                    <span className="font-bold text-[#9CA3AF] uppercase tracking-wider block mb-0.5">
                      RESTRICTED
                    </span>
                    <span>{card.restrictedDetail}</span>
                  </div>
                </div>
              </div>

              {/* Callout Box */}
              <div className="px-6 pb-6">
                <div className="bg-[#F4EAD7] text-[#855B14] border border-[#E5D7BF] text-[11px] font-medium p-3 rounded-xl leading-snug">
                  {card.calloutText}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section: Left Integration Rows + Right Machine Access Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Integration Data Rows */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
            {INTEGRATION_ROWS.map((row, index) => (
              <div
                key={index}
                className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4"
              >
                <div className="flex flex-col sm:max-w-md">
                  <span className="text-xs font-bold text-[#111827] mb-0.5">
                    {row.label}
                  </span>
                  <span className="text-xs text-[#6B7280]">
                    {row.description}
                  </span>
                </div>

                <Link
                  href={row.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E5A44] hover:text-[#0B4836] transition-colors shrink-0 font-mono"
                >
                  <span>{row.linkText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          {/* Right Column: Machine Access Card with Image Background */}
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[4/3] rounded-[28px] overflow-hidden shadow-md border border-black/10 bg-gray-900 flex flex-col justify-end p-6">
              {/* Background Image */}
              <Image
                src="/images/sec/10.png"
                alt="Two professionals discussing machine access outdoor workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Floating Overlay Detail Box */}
              <div className="relative z-10 w-full bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-black/10 flex flex-col items-start">
                <span className="text-[10px] font-bold tracking-widest text-[#6B7280] uppercase font-mono mb-1">
                  MACHINE ACCESS
                </span>

                <p className="text-xs text-[#111827] leading-relaxed font-medium">
                  Security Overview explains principles — secrets, tokens and
                  hidden scopes never appear in examples.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
