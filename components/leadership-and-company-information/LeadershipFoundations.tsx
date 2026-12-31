import React from "react";

const MARKETPLACE_PRINCIPLES = [
  {
    title: "Explainable trust",
    description:
      "Important trust signals and decisions should have a defined basis.",
  },
  {
    title: "Evidence and accountability",
    description:
      "Important claims and actions should be supported by records. Technology should assist accountable decisions.",
  },
  {
    title: "Clarity",
    description:
      "Buyers deserve understandable scope, authority, price, milestones and payment state.",
  },
  {
    title: "Professional dignity",
    description: "Expert services should not be reduced to commodity labor.",
  },
  {
    title: "Global context",
    description:
      "Jurisdictional differences must be respected and surfaced.",
  },
  {
    title: "Claim discipline",
    description: "Marketing must not outrun implemented capability.",
  },
];

export default function LeadershipFoundations() {
  return (
    <section className="w-full bg-[#102029] py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <h2 className="text-[22px] font-bold leading-[30px] text-[#5FD6AE]">
          The foundations of our marketplace
        </h2>

        <p className="mt-[14px] max-w-[1040px] text-4xl sm:text-5xl lg:text-[60px] font-bold leading-[1.13] lg:leading-[68px] tracking-[-1.2px] text-[#EDF4F2]">
          Professional expertise deserves a marketplace built for trust.
        </p>

        <p className="mt-[20px] text-[17px] font-normal leading-[27px] text-[#B9C7C4]">
          These are company principles, not personal statements.
        </p>

        <dl className="mt-[56px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[44px] gap-y-[40px]">
          {MARKETPLACE_PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="border-t-[0.8px] border-white/30 pt-[18px]"
            >
              <dt className="text-[22px] font-bold leading-[29px] text-[#EDF4F2]">
                {item.title}
              </dt>
              <dd className="mt-[6px] text-[17px] font-normal leading-[27px] text-[#C6D4D1]">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
