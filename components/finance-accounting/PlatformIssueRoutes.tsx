import React from "react";
import Image from "next/image";
import Link from "next/link";

interface IssueRouteCard {
  tag: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const ISSUE_ROUTES: IssueRouteCard[] = [
  {
    tag: "ZOIKORUM PAYMENTS",
    title: "Payment or billing issue",
    description: "Payment Support and Fees & Billing.",
    linkText: "Payment Support →",
    href: "/payments/support",
    imageSrc: "/images/finance/7.png",
    imageAlt: "Interior setup representing payment and billing infrastructure",
  },
  {
    tag: "DISPUTES",
    title: "Contested engagement",
    description: "An open dispute is not a finding of fault.",
    linkText: "Dispute Resolution →",
    href: "/disputes/resolution",
    imageSrc: "/images/finance/8.png",
    imageAlt: "Professional reviewing contested engagement details on laptop",
  },
  {
    tag: "SAFETY",
    title: "Misrepresentation concern",
    description: "Report through Trust & Safety.",
    linkText: "Report a Concern →",
    href: "/trust-safety/report",
    imageSrc: "/images/finance/9.png",
    imageAlt: "Corporate team meeting addressing misrepresentation concerns",
  },
  {
    tag: "PRIVACY",
    title: "Data handling",
    description: "Privacy Center and Data Protection.",
    linkText: "Privacy Center →",
    href: "/privacy/center",
    imageSrc: "/images/finance/10.png",
    imageAlt: "Data protection specialist working at dual monitor desktop",
  },
] as const;

export default function PlatformIssueRoutes() {
  return (
    <section
      id="platform-issue-routes"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              NOT A FINANCE-SERVICES QUESTION?
            </span>
          </div>

          <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
            The right route <span className="text-[#0E5A44]">for</span> <br />
            <span className="text-[#0E5A44]">platform issues.</span>
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {ISSUE_ROUTES.map((card, index) => (
            <div
              key={index}
              className="relative w-full rounded-[32px] overflow-hidden min-h-[360px] shadow-[0_4px_12px_#0000001A] border border-black/10 bg-gray-900 flex flex-col justify-end p-6 group"
            >
              {/* Background Image */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />

              {/* Content Overlay */}
              <div className="relative z-10 flex flex-col items-start">
                <span className="text-[10px] font-mono font-bold tracking-widest text-gray-400 uppercase mb-2">
                  {card.tag}
                </span>

                <h3 className="text-xl font-bold text-white mb-2">
                  {card.title}
                </h3>

                <p className="text-xs text-gray-300 font-normal leading-relaxed mb-6">
                  {card.description}
                </p>

                <Link
                  href={card.href}
                  className="text-xs font-mono font-semibold text-white group-hover:text-[#9ED6CF] transition-colors"
                >
                  {card.linkText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
