import React from "react";
import Image from "next/image";

interface StageCard {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const STAGE_CARDS: StageCard[] = [
  {
    number: "01",
    title: "Identify",
    subtitle: "Which payment stage is affected?",
    description: "Resolve context and classify — no generic ticket.",
    imageSrc: "/images/pay/11.png",
    imageAlt: "Identify payment stage workspace",
  },
  {
    number: "02",
    title: "Diagnose",
    subtitle: "What does the source currently say?",
    description: "Read state, currentness, safe reason and dependencies.",
    imageSrc: "/images/pay/12.png",
    imageAlt: "Diagnose payment source workspace",
  },
  {
    number: "03",
    title: "Resolve or route",
    subtitle: "Can the owner act now?",
    description: "Self-service, specialist action or a support case.",
    imageSrc: "/images/pay/13.png",
    imageAlt: "Resolve or route workspace",
  },
  {
    number: "04",
    title: "Track",
    subtitle: "What happens after it started?",
    description: "Case state and next actor — no invented SLA.",
    imageSrc: "/images/pay/14.png",
    imageAlt: "Track payment case workspace",
  },
  {
    number: "05",
    title: "Reconcile",
    subtitle: "Did the financial state converge?",
    description: "Compare case expectation with current source state.",
    imageSrc: "/images/pay/15.png",
    imageAlt: "Reconcile financial state workspace",
  },
  {
    number: "06",
    title: "Close",
    subtitle: "Resolved or correctly transferred?",
    description: "Outcome category, source reference and record link.",
    imageSrc: "/images/pay/16.png",
    imageAlt: "Close payment support workspace",
  },
] as const;

export default function PaymentSupportStages() {
  return (
    <section
      id="payment-stages"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              HOW PAYMENT SUPPORT WORKS
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-4xl">
            Identify. Diagnose. Resolve or route.{" "}
            <span className="text-[#0E5A44]">Track. Reconcile. Close.</span>
          </h2>
        </div>

        {/* 6 Cards Grid (Responsive 1 to 3 to 6 columns depending on layout) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
          {STAGE_CARDS.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden border border-black/10 shadow-sm flex flex-col justify-between group"
            >
              {/* Top Image Thumbnail */}
              <div className="relative w-full aspect-[20/10] bg-gray-200 overflow-hidden">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 16vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase font-mono mb-2 block">
                    {card.number}
                  </span>
                  <h3 className="text-base font-bold text-[#111827] mb-1">
                    {card.title}
                  </h3>
                  <p className="text-xs font-medium text-[#374151] leading-snug mb-4">
                    {card.subtitle}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/5">
                  <p className="text-[11px] text-[#6B7280] leading-relaxed font-normal">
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
