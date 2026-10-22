import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface SecurityCard {
  kicker: string;
  title: string;
  description: string;
  actionLabel: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const SECURITY_CARDS: SecurityCard[] = [
  {
    kicker: "HOLD / DISPUTE",
    title: "Progression paused",
    description:
      "Shows the source-backed blocker and routes to Dispute Resolution — no fault assigned.",
    actionLabel: "Dispute Resolution",
    href: "#",
    imageSrc: "/images/pay/18.png",
    imageAlt: "Person working on laptop reviewing held progression",
  },
  {
    kicker: "SUSPICIOUS / UNAUTHORIZED",
    title: "Payment Security",
    description:
      "Safe context preserved; never send credentials in a general case.",
    actionLabel: "Report a security concern",
    href: "#",
    imageSrc: "/images/pay/19.png",
    imageAlt: "Security operations architectural overview",
  },
  {
    kicker: "ACCESS / PERMISSION",
    title: "Can't act as expected?",
    description:
      "Routes to the identity/organization authority owner and the relevant specialist.",
    actionLabel: "Check your access",
    href: "#",
    imageSrc: "/images/pay/20.png",
    imageAlt: "Modern workspace interior representing access control",
  },
] as const;

export default function HoldsDisputesSecurity() {
  return (
    <section
      id="holds-disputes-security"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              HOLDS, DISPUTES & SECURITY
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] max-w-4xl leading-[1.1]">
            Unfamiliar activity is a security issue —{" "}
            <span className="text-[#0E5A44]">not a billing question.</span>
          </h2>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECURITY_CARDS.map((card, index) => (
            <div
              key={index}
              className="relative w-full aspect-[3/4] sm:aspect-[4/5] rounded-[32px] overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-6 sm:p-8 group bg-gray-900"
            >
              {/* Background Image with Dark Gradient Overlay */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20" />

              {/* Bottom-Aligned Content */}
              <div className="relative z-10 flex flex-col justify-end">
                <span className="text-[10px] font-bold tracking-widest text-gray-300 uppercase font-mono mb-2 block">
                  {card.kicker}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug mb-2">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal mb-6">
                  {card.description}
                </p>

                {/* Action Link */}
                <div>
                  <a
                    href={card.href}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white group-hover:text-[#A3E635] transition-colors"
                  >
                    <span>{card.actionLabel}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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
