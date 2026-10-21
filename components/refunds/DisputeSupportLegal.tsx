import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface OwnerCard {
  kicker: string;
  title: string;
  description: string;
  actionLabel: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const OWNER_CARDS: OwnerCard[] = [
  {
    kicker: "DISPUTE RESOLUTION",
    title: "Contested delivery or acceptance",
    description:
      "Request preserved, routed to dispute; resulting hold/resolution consumed.",
    actionLabel: "Open dispute",
    href: "#",
    imageSrc: "/images/refund/14.png",
    imageAlt: "Person working on laptop reviewing dispute request",
  },
  {
    kicker: "PAYMENT SUPPORT",
    title: "Payment execution or error",
    description:
      "Payment reference and support route — never relabelled as a policy denial.",
    actionLabel: "Get payment help",
    href: "#",
    imageSrc: "/images/refund/15.png",
    imageAlt: "Person counting currency and handling payment support",
  },
  {
    kicker: "APPLICABLE TERMS",
    title: "Legal entitlement questions",
    description: "Approved term reference and product state — no legal advice.",
    actionLabel: "View terms",
    href: "#",
    imageSrc: "/images/refund/16.png",
    imageAlt: "Professionals reviewing legal agreement documents",
  },
  {
    kicker: "TRUST & SAFETY",
    title: "Fraud or safety concern",
    description: "Routed to Trust & Safety with relevant evidence preserved.",
    actionLabel: "Report a concern",
    href: "#",
    imageSrc: "/images/refund/17.png",
    imageAlt: "Person at desk reviewing safety report on computer",
  },
  {
    kicker: "POLICY & APPROVAL",
    title: "Organization exception",
    description: "An explicit exception/approval route where supported.",
    actionLabel: "Request exception",
    href: "#",
    imageSrc: "/images/refund/18.png",
    imageAlt: "Colleagues discussing organizational exceptions in office",
  },
] as const;

export default function DisputeSupportLegal(): React.JSX.Element {
  return (
    <section
      id="boundaries"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              DISPUTE, SUPPORT & LEGAL BOUNDARIES
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] max-w-3xl leading-tight">
            The right owner{" "}
            <span className="text-[#0E5A44]">for every situation.</span>
          </h2>
        </div>

        {/* 5 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {OWNER_CARDS.map((card, index) => (
            <div
              key={index}
              className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-6 group bg-gray-900"
            >
              {/* Background Image with Dark Gradient Overlay */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20" />

              {/* Bottom-Aligned Content */}
              <div className="relative z-10 flex flex-col justify-end">
                <span className="text-[10px] font-bold tracking-widest text-[#9ED6CF] uppercase font-mono mb-2 block">
                  {card.kicker}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-snug mb-2">
                  {card.title}
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed font-normal mb-4">
                  {card.description}
                </p>

                {/* Action Link */}
                <div>
                  <a
                    href={card.href}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-white group-hover:text-[#A3E635] transition-colors"
                  >
                    <span>{card.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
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
