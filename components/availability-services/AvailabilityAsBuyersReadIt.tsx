import React from "react";

interface AvailabilityCard {
  label: string;
  badgeDotBg?: string;
  isDashedDot?: boolean;
  statusType: string;
  description: string;
  isDarkCard?: boolean;
}

const AVAILABILITY_CARDS: AvailabilityCard[] = [
  {
    label: "Available now",
    badgeDotBg: "bg-[#0E5A44]",
    statusType: "DECLARED",
    description:
      "Open to relevant opportunities now. Start timing is confirmed during the engagement process.",
  },
  {
    label: "Available from [date]",
    badgeDotBg: "bg-[#C28E2C]",
    statusType: "DECLARED",
    description:
      "Declared availability begins on this date; final timing depends on the engagement.",
  },
  {
    label: "By request",
    badgeDotBg: "bg-[#111827]",
    statusType: "DECLARED",
    description:
      "Contact or invite the professional to confirm timing for your need.",
  },
  {
    label: "Needs confirmation",
    isDashedDot: true,
    statusType: "STALE",
    description:
      "The last declaration is no longer current enough to present as active.",
  },
  {
    label: "No label",
    statusType: "NOT SHOWN",
    description:
      'Absence means no publishable signal — never infer "unavailable".',
    isDarkCard: true,
  },
] as const;

export default function AvailabilityAsBuyersReadIt() {
  return (
    <section
      id="availability"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              AVAILABILITY, AS BUYERS READ IT
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] max-w-xl font-semibold tracking-tight text-[#111827] leading-[1.1] max-w-3xl">
            Clear words,{" "}
            <span className="text-[#0E5A44]">never a colored dot alone.</span>
          </h2>
        </div>

        {/* 5 Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
          {AVAILABILITY_CARDS.map((card, index) => (
            <div
              key={index}
              className={`rounded-3xl p-6 border flex flex-col justify-between shadow-2xs ${
                card.isDarkCard
                  ? "bg-[#0F151B] border-black/10 text-white"
                  : "bg-white border-black/10 text-[#111827]"
              }`}
            >
              <div>
                {/* Status Pill Badge */}
                <div
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border mb-6 text-xs font-mono font-medium ${
                    card.isDarkCard
                      ? "bg-white text-[#111827] border-white/20"
                      : "bg-[#F6F4EF]/60 border-black/10 text-[#111827]"
                  }`}
                >
                  {/* Badge Dot Icon */}
                  {card.badgeDotBg && (
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${card.badgeDotBg} shrink-0`}
                    />
                  )}

                  {/* Dashed Square for Stale / Needs confirmation */}
                  {card.isDashedDot && (
                    <span className="w-2.5 h-2.5 border border-dashed border-[#6B7280] shrink-0" />
                  )}

                  <span className="truncate">{card.label}</span>
                </div>

                {/* Status Type Label */}
                <span
                  className={`text-[10px] font-bold tracking-widest uppercase font-mono block mb-2 ${
                    card.isDarkCard ? "text-gray-400" : "text-[#9CA3AF]"
                  }`}
                >
                  {card.statusType}
                </span>

                {/* Description */}
                <p
                  className={`text-xs sm:text-sm leading-relaxed font-normal ${
                    card.isDarkCard ? "text-gray-300" : "text-[#4B5563]"
                  }`}
                >
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
