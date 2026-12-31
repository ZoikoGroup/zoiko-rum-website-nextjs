import React from "react";

const REPORT_AREAS = [
  {
    area: "Procurement activity",
    shows: "Sourcing requests, their stages and overall activity",
    ask: "Which requests are counted, and from what date?",
  },
  {
    area: "Approvals",
    shows: "Decision status, time taken and escalations",
    ask: "Does the clock start at submission or at assignment?",
  },
  {
    area: "Supplier engagement",
    shows: "Supplier participation and contract milestones",
    ask: "Who may see supplier-level detail?",
  },
  {
    area: "Financial oversight",
    shows: "Committed or invoiced amounts",
    ask: "Has finance approved the source, currency and tax treatment?",
  },
  {
    area: "Audit evidence",
    shows: "Access logs, decision records and export history",
    ask: "How long are records kept, and who may read them?",
  },
];

export default function ReportingCoverageTable() {
  return (
    <section id="example-areas" className="w-full py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
          What reports could cover
        </h2>

        <p className="mt-[14px] max-w-[760px] text-[18px] sm:text-[21px] font-normal leading-[32px] text-[#4B5763]">
          These are examples to plan with, not a list of available reports.
        </p>

        <div className="mt-[40px] w-full overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="w-[290px] pb-[14px] pr-[36px] text-[16px] font-semibold leading-[27px] text-[#4B5763] align-top"
                >
                  Area
                </th>
                <th
                  scope="col"
                  className="pb-[14px] pr-[36px] text-[16px] font-semibold leading-[27px] text-[#4B5763] align-top"
                >
                  What it could show
                </th>
                <th
                  scope="col"
                  className="pb-[14px] pr-[36px] text-[16px] font-semibold leading-[27px] text-[#4B5763] align-top"
                >
                  What to ask
                </th>
              </tr>
            </thead>
            <tbody>
              {REPORT_AREAS.map((row) => (
                <tr key={row.area} className="border-t-[0.8px] border-[#C6CCC7]">
                  <th
                    scope="row"
                    className="py-[22px] pr-[36px] text-[21px] font-bold leading-[28px] text-[#14202B] align-top"
                  >
                    {row.area}
                  </th>
                  <td className="py-[22px] pr-[36px] text-[17.5px] font-normal leading-[27px] text-[#2F3E4A] align-top">
                    {row.shows}
                  </td>
                  <td className="py-[22px] pr-[36px] text-[17.5px] font-normal leading-[27px] text-[#2F3E4A] align-top">
                    {row.ask}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
