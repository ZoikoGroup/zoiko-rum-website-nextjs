import React from "react";
import Image from "next/image";

export default function ChooseYourNextStep() {
  const cards = [
    {
      image: "/images/pro/14.png",
      tag: "EVALUATE FIT",
      title: "See it for your procurement team",
      description:
        "See how ZoikoRum can support governed external engagements across sourcing, approvals, contracts, payment state and evidence.",
      buttonText: "Request a Demo",
      isDark: false,
      buttonStyle: "bg-[#111827] hover:bg-[#1F2937] text-white",
    },
    {
      image: "/images/pro/15.png",
      tag: "EVALUATE ARTIFACTS",
      title: "Procurement & security materials",
      description:
        "Request the current approved procurement/security materials — only where a governed request flow exists.",
      buttonText: "Request Procurement Pack",
      isDark: false,
      buttonStyle:
        "bg-white hover:bg-neutral-50 text-[#1A1A1A] border border-[#E6E2D8]",
    },
    {
      image: "/images/pro/16.png",
      tag: "EXISTING ENTERPRISE USER",
      title: "Access your environment",
      description: "Access your organization's enterprise environment.",
      buttonText: "Enterprise Access",
      isDark: true,
      buttonStyle: "bg-white hover:bg-neutral-100 text-[#0B0F17]",
    },
    {
      image: "/images/pro/17.png",
      tag: "NEED EXPERTISE FIRST",
      title: "Start with the marketplace",
      description: "Bring governance into the engagement as needed.",
      buttonText: "Find Professionals",
      isDark: false,
      buttonStyle:
        "bg-white hover:bg-neutral-50 text-[#1A1A1A] border border-[#E6E2D8]",
    },
  ];

  return (
    <section className="bg-[#F7F5F0] text-[#1A1A1A] py-24 px-6 md:px-12 flex flex-col items-center justify-start font-sans antialiased overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col">
        {/* Top Header Section */}
        <div className="mb-16">
          {/* Top Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#0A6660]"></span>
            <span className="text-[#0A6660] text-xs font-semibold tracking-[0.2em] uppercase">
              PROCUREMENT EVALUATION
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-left tracking-tight max-w-2xl leading-[1.08]">
            Choose your{" "}
            <span className="text-[#0A6660] font-semibold block sm:inline">
              next step.
            </span>
          </h1>
        </div>

        {/* 4 Navigation Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`rounded-3xl border overflow-hidden flex flex-col justify-between shadow-[0_4px_12px_#0000001A] transition-transform duration-200 hover:-translate-y-1 ${
                card.isDark
                  ? "bg-[#0B0F17] text-white border-[#1F2937]"
                  : "bg-white text-[#1A1A1A] border-[#E6E2D8]"
              }`}
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] w-full bg-neutral-200">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow gap-6">
                <div className="flex flex-col gap-3">
                  {/* Tag */}
                  <span
                    className={`font-mono text-[9px] tracking-widest uppercase font-semibold ${
                      card.isDark ? "text-[#36B3A8]" : "text-[#0A6660]"
                    }`}
                  >
                    {card.tag}
                  </span>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-semibold leading-snug">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p
                    className={`text-xs leading-relaxed ${
                      card.isDark ? "text-[#9CA3AF]" : "text-[#555555]"
                    }`}
                  >
                    {card.description}
                  </p>
                </div>

                {/* Bottom Call to Action Button */}
                <div className="pt-2">
                  <a
                    href="#"
                    className={`inline-block w-full text-center text-xs font-semibold px-4 py-3 rounded-xl transition-all shadow-xs ${card.buttonStyle}`}
                  >
                    {card.buttonText}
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
