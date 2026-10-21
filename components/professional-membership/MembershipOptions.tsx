"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface OptionCard {
  kicker: string;
  title: string;
  price: string;
  currency: string;
  billingBasis: string;
  entitlements: string[];
  limits: string;
  renewal: string;
  availability: string;
  buttonLabel: string;
  imageSrc: string;
  imageAlt: string;
  isContactSales?: boolean;
}

const PUBLISHED_CARDS: OptionCard[] = [
  {
    kicker: "INDIVIDUAL PROFESSIONALS",
    title: "[Option A]",
    price: "[Price]",
    currency: "[CUR]",
    billingBasis: "[Billing basis] · taxes per source",
    entitlements: ["[Entitlement 1]", "[Entitlement 2]", "[Entitlement 3]"],
    limits: "[Material limit]",
    renewal: "[Per terms]",
    availability: "[Your market]",
    buttonLabel: "View details & choose",
    imageSrc: "/images/member/1.png",
    imageAlt: "Professional working on desktop",
  },
  {
    kicker: "INDIVIDUAL PROFESSIONALS",
    title: "[Option B]",
    price: "[Price]",
    currency: "[CUR]",
    billingBasis: "[Billing basis] · taxes per source",
    entitlements: ["[Entitlement 1]", "[Entitlement 2]", "[Entitlement 4]"],
    limits: "[Material limit]",
    renewal: "[Per terms]",
    availability: "[Your market]",
    buttonLabel: "View details & choose",
    imageSrc: "/images/member/2.png",
    imageAlt: "Professional reviewing documents",
  },
  {
    kicker: "INDIVIDUAL PROFESSIONALS",
    title: "[Option C]",
    price: "Contact for terms",
    currency: "",
    billingBasis: "Where the catalog defines it",
    entitlements: [
      "[Entitlement set]",
      "[Support entitlement, if defined]",
      "[Entitlement 5]",
    ],
    limits: "[Material limit]",
    renewal: "[Per terms]",
    availability: "[Selected markets]",
    buttonLabel: "Contact sales",
    imageSrc: "/images/member/3.png",
    imageAlt: "Professional working on laptop",
    isContactSales: true,
  },
] as const;

export default function MembershipOptions() {
  const [catalogState, setCatalogState] = useState<
    "published" | "not-published"
  >("published");

  return (
    <section
      id="membership-options"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                MEMBERSHIP OPTIONS · PROFESSIONAL
              </span>
            </div>

            <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-3xl">
              Choose how you work —{" "}
              <span className="text-[#0E5A44]">with every term visible.</span>
            </h2>
          </div>

          <div className="text-xs text-[#6B7280] font-normal max-w-xs leading-relaxed pb-2">
            Options come only from the Membership Catalog. Preview both states
            below.
          </div>
        </div>

        {/* Catalog State Toggle Bar */}
        <div className="flex items-center gap-3 mb-10">
          <span className="text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase font-mono">
            CATALOG STATE
          </span>

          <div className="bg-[#EAE8E1] p-1 rounded-xl flex items-center border border-black/5">
            <button
              onClick={() => setCatalogState("published")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
                catalogState === "published"
                  ? "bg-white text-[#111827] shadow-2xs"
                  : "text-[#6B7280] hover:text-[#111827]"
              }`}
            >
              Published (example)
            </button>
            <button
              onClick={() => setCatalogState("not-published")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
                catalogState === "not-published"
                  ? "bg-white text-[#111827] shadow-2xs"
                  : "text-[#6B7280] hover:text-[#111827]"
              }`}
            >
              Not published
            </button>
          </div>
        </div>

        {/* 3 Pricing/Option Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PUBLISHED_CARDS.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden border border-black/10 shadow-sm flex flex-col justify-between group"
            >
              {/* Card Header Image */}
              <div className="relative w-full aspect-[23/9] bg-gray-200 overflow-hidden">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Main Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  {/* Category Kicker */}
                  <span className="text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase font-mono block mb-2">
                    {card.kicker}
                  </span>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#111827] mb-3">
                    {card.title}
                  </h3>

                  {/* Price & Billing Basis */}
                  <div className="mb-6">
                    <div className="text-lg font-mono font-bold text-[#111827]">
                      {card.price} {card.currency}
                    </div>
                    <span className="text-[11px] text-[#6B7280] font-normal block mt-0.5">
                      {card.billingBasis}
                    </span>
                  </div>

                  {/* Entitlements Checklist */}
                  <div className="flex flex-col gap-2.5 py-4 border-t border-b border-black/5 mb-6 text-xs sm:text-sm">
                    {card.entitlements.map((entitlement, entitlementIdx) => (
                      <div
                        key={entitlementIdx}
                        className="flex items-center gap-2.5"
                      >
                        <Check className="w-4 h-4 text-[#0E5A44] shrink-0 stroke-[2.5]" />
                        <span className="text-[#374151] font-normal">
                          {entitlement}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Specs List */}
                  <div className="flex flex-col gap-1.5 text-[11px] text-[#6B7280] font-normal mb-6">
                    <div>
                      <span className="font-medium text-[#374151]">
                        Limits:
                      </span>{" "}
                      {card.limits}
                    </div>
                    <div>
                      <span className="font-medium text-[#374151]">
                        Renewal:
                      </span>{" "}
                      {card.renewal}
                    </div>
                    <div>
                      <span className="font-medium text-[#374151]">
                        Availability:
                      </span>{" "}
                      {card.availability}
                    </div>
                  </div>
                </div>

                {/* Bottom Disclaimer Banner & CTA */}
                <div>
                  <div className="bg-[#F5ECE0] text-[#855B14] border border-[#EAD3B9] text-[10px] font-semibold px-3 py-2 rounded-xl mb-4 leading-snug">
                    Not implied: verification, Professional Tier or ranking.
                  </div>

                  <button className="w-full bg-[#111827] hover:bg-black text-white text-xs sm:text-sm font-semibold py-3.5 rounded-xl transition-colors shadow-xs">
                    {card.buttonLabel}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footnote */}
        <p className="text-[11px] text-[#9CA3AF] font-normal mt-8">
          Example structure only — every name, price and entitlement is a
          placeholder until the catalog publishes approved values.
        </p>
      </div>
    </section>
  );
}
