import React from "react";

const EXPORT_STEPS = [
  {
    title: "Request",
    description:
      "A signed-in person chooses a report, its scope and an approved format.",
  },
  {
    title: "Check",
    description:
      "Their role, organization and the sensitivity of the data are checked.",
  },
  {
    title: "Prepare",
    description:
      "The file is created separately for that organization and stored securely.",
  },
  {
    title: "Download",
    description:
      "Access lasts a short time, and is checked again when the file is collected.",
  },
];

const FORMAT_QUESTIONS = [
  {
    format: "CSV",
    question:
      "Are values protected so a spreadsheet won’t run them as formulas?",
  },
  {
    format: "XLSX",
    question: "Do dates, numbers and currencies keep the right type?",
  },
  {
    format: "PDF",
    question: "Does each page show the source, the date and a page number?",
  },
  {
    format: "API",
    question: "Is it documented, limited in scope and authorized?",
  },
];

export default function ReportingControlledExport() {
  return (
    <section
      id="controlled-export"
      className="w-full bg-[#102029] py-16 lg:py-[88px]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-6 lg:gap-[72px] items-end">
          <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#EDF4F2]">
            How a controlled export could work
          </h2>
          <p className="text-[18px] sm:text-[21px] font-normal leading-[32px] text-[#B9C7C4]">
            Use these steps to judge any solution. You can’t request or download
            a report from this page.
          </p>
        </div>

        {/* 4-Step Process Cards */}
        <div className="mt-[48px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
          {EXPORT_STEPS.map((step) => (
            <div
              key={step.title}
              className="bg-[#1B2D37] border-[0.8px] border-white/[0.12] rounded-[20px] px-[26px] pt-[26px] pb-[30px] flex flex-col items-start"
            >
              <div
                aria-hidden="true"
                className="w-[44px] h-[44px] rounded-[22px] bg-[#5FD6AE] shrink-0"
              />
              <h3 className="mt-[18px] text-[23px] font-bold leading-[30px] tracking-[-0.23px] text-[#EDF4F2]">
                {step.title}
              </h3>
              <p className="mt-[6px] text-[16.5px] font-normal leading-[26px] text-[#C6D4D1]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Lifecycle & Expiry Note */}
        <p className="mt-[32px] max-w-[900px] text-[18px] leading-[29px]">
          <strong className="font-bold text-white">
            An export can also fail, be canceled, expire or be deleted.
          </strong>{" "}
          <span className="font-normal text-[#C6D4D1]">
            An old file shouldn’t be reused as if it were new, and access should
            end when a person leaves or a policy changes.
          </span>
        </p>

        {/* Format Questions Panel */}
        <div className="mt-[56px] bg-[#1B2D37] border-[0.8px] border-white/[0.12] rounded-[24px] px-6 sm:px-[38px] py-[34px]">
          <h3 className="text-[25px] font-bold leading-[32px] tracking-[-0.25px] text-[#EDF4F2]">
            Questions to ask about each format
          </h3>
          <p className="mt-[5px] text-[17px] font-normal leading-[27px] text-[#C6D4D1]">
            Listing a format here doesn’t mean it’s available. Confirm which
            ones apply to you.
          </p>

          <dl className="mt-[26px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[28px]">
            {FORMAT_QUESTIONS.map((item) => (
              <div
                key={item.format}
                className="border-t-[0.8px] border-white/25 pt-[16px]"
              >
                <dt className="text-[19px] font-bold leading-[27px] text-[#5FD6AE]">
                  {item.format}
                </dt>
                <dd className="mt-[4px] text-[16.5px] font-normal leading-[26px] text-[#EDF4F2]">
                  {item.question}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
