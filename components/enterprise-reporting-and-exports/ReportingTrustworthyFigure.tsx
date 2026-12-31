import React from "react";

const TRUST_FIELDS = [
  {
    term: "Definition",
    description: "What the figure counts, and what it leaves out.",
  },
  {
    term: "Unit",
    description:
      "The currency or measure, in its original form unless a conversion is approved.",
  },
  {
    term: "Date basis",
    description:
      "The period covered, the time zone, and whether it uses the event date or the update date.",
  },
  {
    term: "Source",
    description: "The system each figure came from.",
  },
  {
    term: "As of",
    description:
      "When the data was last refreshed, with a warning if it’s late or incomplete.",
  },
  {
    term: "Corrections",
    description: "A note when a past figure has been changed.",
  },
];

export default function ReportingTrustworthyFigure() {
  return (
    <section className="w-full bg-[#DCEBE8] py-16 lg:py-[88px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[480px_1fr] gap-12 lg:gap-[80px] items-center">
          {/* Left Column: Concept Report Wireframe */}
          <div
            aria-label="Concept sketch of a report page with blank bars and labels for definition, unit, date basis, source and as-of date. It contains no data."
            className="bg-white border-[1.6px] border-dashed border-[#7E918C] rounded-[24px] px-[32px] pt-[28px] pb-[26px] w-full max-w-[480px]"
          >
            <p className="text-[15px] font-semibold leading-[22px] text-[#8A5A0B]">
              Concept only. No real data.
            </p>

            <p className="mt-[18px] text-[25px] font-bold leading-[32px] text-[#14202B]">
              Report title
            </p>

            <p className="text-[16px] font-normal leading-[24px] text-[#4B5763]">
              Definition and unit
            </p>

            {/* Blank Placeholder Bars */}
            <div className="mt-[22px] h-[136px] border-b-[1.6px] border-[#C6CCC7] flex items-end gap-[18px]">
              {[0, 1, 2, 3, 4].map((bar) => (
                <div
                  key={bar}
                  className="flex-1 h-[112px] bg-[#F5F5F2] border-t-[1.6px] border-l-[1.6px] border-r-[1.6px] border-dashed border-[#9DBDB5] rounded-t-[10px]"
                />
              ))}
            </div>

            <p className="mt-[10px] text-[16px] font-normal leading-[24px] text-[#4B5763]">
              Date basis and time zone
            </p>

            {/* Blank Placeholder Rows */}
            <div className="mt-[22px] flex flex-col gap-[12px]">
              <div className="h-[12px] w-full rounded-[6px] bg-[#D9DDD8]" />
              <div className="h-[12px] w-full rounded-[6px] bg-[#D9DDD8]" />
              <div className="h-[12px] w-full rounded-[6px] bg-[#D9DDD8]" />
            </div>

            {/* Source & As-of Tags */}
            <div className="mt-[26px] grid grid-cols-2 gap-[12px]">
              <div className="bg-[#DCEBE8] rounded-[12px] px-[16px] py-[12px]">
                <p className="text-[16px] font-semibold leading-[24px] text-[#14202B]">
                  Source
                </p>
              </div>
              <div className="bg-[#DCEBE8] rounded-[12px] px-[16px] py-[12px]">
                <p className="text-[16px] font-semibold leading-[24px] text-[#14202B]">
                  As of
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Definition List */}
          <div className="flex flex-col items-start">
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
              What makes a figure trustworthy
            </h2>

            <p className="mt-[14px] max-w-[680px] text-[18px] sm:text-[21px] font-normal leading-[32px] text-[#3B4953]">
              A number without its context can mislead. Expect every report to
              show these six things.
            </p>

            <dl className="mt-[26px] w-full">
              {TRUST_FIELDS.map((item) => (
                <div
                  key={item.term}
                  className="border-t-[0.8px] border-[#B9D2CC] py-[14px] grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-[8px] sm:gap-[20px] items-start"
                >
                  <dt className="text-[18px] font-bold leading-[27px] text-[#14202B]">
                    {item.term}
                  </dt>
                  <dd className="text-[17px] font-normal leading-[27px] text-[#2F3E4A]">
                    {item.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
