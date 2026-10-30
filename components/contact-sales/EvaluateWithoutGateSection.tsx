"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface EvidenceCard {
  eyebrow: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  className?: string; // For layout span
}

const EVIDENCE_CARDS: EvidenceCard[] = [
  {
    eyebrow: "TRUST",
    title: "Trust Framework",
    description: "How verification, reputation and safety signals work.",
    linkText: "Trust Framework",
    href: "/trust",
    imageSrc: "/images/sale/10.png",
    imageAlt: "Professional working on trust framework evaluation",
    className: "lg:col-[span_10] lg:row-span-2",
  },
  {
    eyebrow: "SECURITY",
    title: "Security Overview",
    description: "Security architecture and evidence routes.",
    linkText: "Security Overview",
    href: "/security",
    imageSrc: "/images/sale/11.png",
    imageAlt: "Team collaborating in a modern secure workspace",
    className: "lg:col-[span_14]",
  },
  {
    eyebrow: "PRIVACY",
    title: "Privacy Center",
    description: "Notices, rights and privacy routes.",
    linkText: "Privacy Center",
    href: "/privacy",
    imageSrc: "/images/sale/13.png",
    imageAlt: "Consultation in privacy and data protection office",
    className: "lg:col-[span_7]",
  },
  {
    eyebrow: "COMPANY",
    title: "About Zoikorum",
    description: "Operator and corporate context.",
    linkText: "About Zoikorum",
    href: "/about",
    imageSrc: "/images/sale/14.png",
    imageAlt: "Zoikorum headquarters exterior building view",
    className: "lg:col-[span_7]",
  },
  {
    eyebrow: "GOVERNANCE",
    title: "Enterprise governance",
    description: "Policy, approvals and records.",
    linkText: "Enterprise",
    href: "/governance",
    imageSrc: "/images/sale/12.png",
    imageAlt: "Professional reviewing enterprise governance documents",
    className: "lg:col-[span_8]",
  },
  {
    eyebrow: "DEVELOPERS",
    title: "Developer Overview",
    description: "API, webhooks and integration sources.",
    linkText: "Developers",
    href: "/developers",
    imageSrc: "/images/sale/15.png",
    imageAlt: "Modern developer desk setup with laptop and mouse",
    className: "lg:col-[span_8]",
  },
  {
    eyebrow: "PRICING",
    title: "Fees & Billing",
    description: "Current public commercial information.",
    linkText: "Fees & Billing",
    href: "/pricing",
    imageSrc: "/images/sale/16.png",
    imageAlt: "Tablet showing pricing tables next to tea cup",
    className: "lg:col-[span_8]",
  },
];

export default function EvaluateWithoutGateSection() {
  return (
    <section
      id="evidence"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                EVIDENCE WITHOUT A GATE
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08]">
              Evaluate ZoikoRum <br />
              <span className="text-[#0E5A44]">without a sales gate.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#4B5563] font-normal max-w-sm leading-relaxed">
            Explore public trust, security, privacy, governance, developer and
            pricing information directly from the sources that own those claims.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[repeat(24,minmax(0,1fr))] lg:auto-rows-[200px] gap-3">
          {EVIDENCE_CARDS.map((card, idx) => (
            <div
              key={idx}
              className={`${card.className} relative overflow-hidden rounded-[24px] min-h-[240px] lg:min-h-0 bg-gray-900 flex flex-col justify-end`}
            >
              {/* Background Image */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" />

              {/* Card Content (bottom aligned) */}
              <div className="relative z-10 p-5 sm:p-6 flex flex-col gap-1">
                <span className="font-mono text-[10px] tracking-widest text-[#34D1BF] uppercase">
                  {card.eyebrow}
                </span>

                <h3 className="text-lg font-semibold text-white leading-snug">
                  {card.title}
                </h3>

                <p className="text-xs text-gray-200 leading-relaxed font-normal">
                  {card.description}
                </p>

                <Link
                  href={card.href}
                  className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-white"
                >
                  <span>{card.linkText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
