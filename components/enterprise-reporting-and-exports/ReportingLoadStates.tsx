import React from "react";

const LOAD_STATES = [
  {
    status: "No matching records",
    meaning: "Nothing fits your filters. That isn’t proof that nothing happened.",
  },
  {
    status: "No access",
    meaning:
      "You don’t have permission. The message shouldn’t reveal the report’s name or size.",
  },
  {
    status: "Data is delayed",
    meaning: "The report should show when the data was last verified.",
  },
  {
    status: "Export failed",
    meaning: "You can try again, without seeing technical details.",
  },
  {
    status: "Link expired",
    meaning: "You need a new export, if you’re still authorized.",
  },
];

export default function ReportingLoadStates() {
  return (
    <section className="w-full py-16 lg:py-[88px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[430px_1fr] gap-12 lg:gap-[80px] items-start">
          {/* Left Column */}
          <div>
            <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
              When a report doesn’t load
            </h2>
            <p className="mt-[14px] text-[18px] sm:text-[21px] font-normal leading-[32px] text-[#4B5763]">
              Clear messages stop people drawing the wrong conclusion. This is
              what each one should mean.
            </p>
          </div>

          {/* Right Column: Definition List Card */}
          <dl className="bg-white border-[0.8px] border-[#D9DDD8] rounded-[14px] px-6 sm:px-[40px] py-[14px] shadow-[0px_16px_20px_rgba(20,32,43,0.08)]">
            {LOAD_STATES.map((item, idx) => (
              <div
                key={item.status}
                className={`py-[22px] grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-[8px] sm:gap-[24px] items-start ${
                  idx > 0 ? "border-t-[0.8px] border-[#D9DDD8]" : ""
                }`}
              >
                <dt className="text-[19px] font-bold leading-[28px] text-[#14202B]">
                  {item.status}
                </dt>
                <dd className="text-[17px] font-normal leading-[27px] text-[#4B5763]">
                  {item.meaning}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
