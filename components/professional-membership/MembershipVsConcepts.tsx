import React from "react";
import Image from "next/image";

interface ConceptCard {
  owner: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const CONCEPT_CARDS: ConceptCard[] = [
  {
    owner: "OWNED BY PROFILE + PRICING",
    title: "Professional rates",
    description: "Membership never sets or implies what you charge clients.",
    imageSrc: "/images/member/4.png",
    imageAlt: "Professional setting pricing at workspace",
  },
  {
    owner: "OWNED BY PRICING / BILLING",
    title: "Marketplace fees",
    description: "Linked to fee disclosure — rates aren't duplicated here.",
    imageSrc: "/images/member/5.png",
    imageAlt: "Laptop showing marketplace fees breakdown",
  },
  {
    owner: "OWNED BY TRUST & VERIFICATION",
    title: "Verification",
    description:
      "Buying a plan never verifies identity, credentials or eligibility.",
    imageSrc: "/images/member/6.png",
    imageAlt: "Professional profile identity verification subject",
  },
  {
    owner: "OWNED BY TIER PROGRAM",
    title: "Professional Tiers",
    description:
      "Paid membership never assigns or accelerates earned tier standing.",
    imageSrc: "/images/member/7.png",
    imageAlt: "Smiling professional representing earned tier standing",
  },
  {
    owner: "OWNED BY MARKETPLACE RANKING",
    title: "Search ranking",
    description:
      "No paid ranking promise unless policy-approved and clearly labeled.",
    imageSrc: "/images/member/8.png",
    imageAlt: "Search and marketplace ranking workspace",
  },
  {
    owner: "OWNED BY PAYMENTS & PAYOUTS",
    title: "Payment & payout",
    description: "No faster payout or guaranteed payment is implied.",
    imageSrc: "/images/member/9.png",
    imageAlt: "Financial tablet and tea cup representing payouts",
  },
  {
    owner: "OWNED BY CONTRACTS / WORKFLOW",
    title: "Engagement controls",
    description:
      "An entitlement may expose a feature; the workflow stays authoritative.",
    imageSrc: "/images/member/10.png",
    imageAlt: "Colleagues discussing contract controls on laptops",
  },
  {
    owner: "OWNED BY SUPPORT DOMAIN",
    title: "Support",
    description: "Support entitlements shown only if the catalog defines them.",
    imageSrc: "/images/member/11.png",
    imageAlt: "Support consultation session in office lounge",
  },
] as const;

export default function MembershipVsConcepts() {
  return (
    <section
      id="membership-vs-concepts"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              MEMBERSHIP VS OTHER ZOIKORUM CONCEPTS
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-3xl">
            What membership is —{" "}
            <span className="text-[#0E5A44]">and what it isn’t.</span>
          </h2>
        </div>

        {/* 4x2 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CONCEPT_CARDS.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden border border-black/10 shadow-2xs flex flex-col justify-between group"
            >
              {/* Header Image */}
              <div className="relative w-full aspect-[16/9] bg-gray-200 overflow-hidden">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase font-mono block mb-2">
                    {card.owner}
                  </span>
                  <h3 className="text-lg font-bold text-[#111827] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
