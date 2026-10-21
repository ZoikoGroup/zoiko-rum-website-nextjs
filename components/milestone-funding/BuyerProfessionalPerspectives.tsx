import React from "react";
import Image from "next/image";

interface PerspectiveCard {
  imageSrc: string;
  imageAlt: string;
  tag: string;
  title: string;
  description: string;
  href?: string;
}

const PERSPECTIVES: PerspectiveCard[] = [
  {
    imageSrc: "/images/fund/13.png",
    imageAlt: "Buyer reviewing funding terms at a desk with laptop",
    tag: "FOR BUYERS",
    title: "Know exactly what you are funding before you commit.",
    description:
      "See the current milestone/version, amount, currency, required approval and applicable fee context before creating a financial operation. If the context changes, stale actions stop.",
    href: "#",
  },
  {
    imageSrc: "/images/fund/14.png",
    imageAlt: "Professionals reviewing milestone delivery states together",
    tag: "FOR PROFESSIONALS & FIRMS",
    title: "See the funding state for the milestone you're delivering.",
    description:
      "Setup-required, processing or source-confirmed — without access to buyer payment credentials, internal thresholds or private financial controls.",
    href: "#",
  },
] as const;

export default function BuyerProfessionalPerspectives(): React.JSX.Element {
  return (
    <section
      id="payout"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              BUYER & PROFESSIONAL PERSPECTIVES
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111827] max-w-4xl leading-tight">
            Both sides see a clear state{" "}
            <span className="text-[#0E5A44]">
              — each with the right detail.
            </span>
          </h2>
        </div>

        {/* Two Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PERSPECTIVES.map((item, index) => (
            <a
              key={index}
              href={item.href || "#"}
              className="group relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-sm border border-black/5 bg-gray-200 block"
            >
              {/* Background Image */}
              <Image
                src={item.imageSrc}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Floating Bottom Content Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#FDFBF7]/95 backdrop-blur-md p-6 sm:p-7 rounded-2xl shadow-lg border border-black/5">
                <div className="text-[10px] font-semibold tracking-widest text-[#0E5A44] uppercase font-mono mb-2">
                  {item.tag}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#111827] mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
