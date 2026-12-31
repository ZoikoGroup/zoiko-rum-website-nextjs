import React from "react";

const DATE_DEFINITIONS = [
  {
    term: "Published",
    description: "When the update first appeared here. It never changes.",
  },
  {
    term: "Updated",
    description:
      "When a real correction was made. A short note says what was corrected.",
  },
  {
    term: "Effective",
    description: "When the change itself starts to apply.",
  },
  {
    term: "Deadline",
    description:
      "When you must have finished any required work, with a time zone.",
  },
];

export default function ChangelogFourDates() {
  return (
    <section className="w-full bg-[#102029] py-16 lg:py-[88px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-12 lg:gap-[80px] items-center">
          {/* Left Column */}
          <div>
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#EDF4F2]">
              Four dates, four meanings
            </h2>
            <p className="mt-[14px] text-[18px] sm:text-[21px] font-normal leading-[32px] text-[#B9C7C4]">
              If a date isn’t confirmed, the update says so instead of guessing.
            </p>
          </div>

          {/* Right Column: 2x2 Date Grid */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-[44px] gap-y-[30px]">
            {DATE_DEFINITIONS.map((item) => (
              <div
                key={item.term}
                className="border-t-[0.8px] border-white/[0.28] pt-[16px]"
              >
                <dt className="text-[22px] font-bold leading-[29px] text-[#5FD6AE]">
                  {item.term}
                </dt>
                <dd className="mt-[4px] text-[17px] font-normal leading-[27px] text-[#C6D4D1]">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
