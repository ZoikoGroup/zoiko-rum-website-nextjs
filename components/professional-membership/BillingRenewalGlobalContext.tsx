import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface PolicyCard {
  kicker: string;
  title: string;
  description: string;
  linkText: string;
  linkHref: string;
  imageSrc: string;
  imageAlt: string;
}

const POLICY_CARDS: PolicyCard[] = [
  {
    kicker: "BILLING & RENEWAL",
    title: "Shown before commitment",
    description:
      "Auto/manual/fixed-term semantics only from authoritative terms; billing records linked.",
    linkText: "Fees & Billing",
    linkHref: "#",
    imageSrc: "/images/member/13.png",
    imageAlt: "Professional typing on laptop outdoors",
  },
  {
    kicker: "PROFESSIONAL VS FIRM",
    title: "Explicit context",
    description:
      "Firm offers render only when the catalog defines them — no inferred seats, admins or pooled entitlements.",
    linkText: "Join as a Firm",
    linkHref: "#",
    imageSrc: "/images/member/14.png",
    imageAlt: "Team collaborating at group table with laptops",
  },
  {
    kicker: "MARKET & JURISDICTION",
    title: "Never silently switched",
    description:
      "Authoritative currency and tax only. Membership never overrides licensing or service eligibility.",
    linkText: "Verification Process",
    linkHref: "#",
    imageSrc: "/images/member/15.png",
    imageAlt: "Modern corporate office boardroom interior",
  },
] as const;

export default function BillingRenewalGlobalContext() {
  return (
    <section
      id="billing-renewal-global-context"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              BILLING, RENEWAL & CANCELLATION · GLOBAL CONTEXT
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-3xl">
            Terms that apply —{" "}
            <span className="text-[#0E5A44]">wherever you work.</span>
          </h2>
        </div>

        {/* 3-Column Image Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {POLICY_CARDS.map((card, index) => (
            <div
              key={index}
              className="relative w-full min-h-[440px] sm:min-h-[480px] rounded-[32px] overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-6 sm:p-8 bg-gray-900 group"
            >
              {/* Background Image with Bottom Dark Gradient Overlay */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent" />

              {/* Bottom Content Group */}
              <div className="relative z-10 flex flex-col justify-end">
                <span className="text-[10px] font-bold tracking-widest text-[#9ED6CF] uppercase font-mono block mb-2">
                  {card.kicker}
                </span>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal mb-6">
                  {card.description}
                </p>

                {/* Bottom Action Link */}
                <div>
                  <a
                    href={card.linkHref}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-[#0E5A44] transition-colors group/link"
                  >
                    <span>{card.linkText}</span>
                    <ArrowRight className="w-4 h-4 text-[#FFFFFF] group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
