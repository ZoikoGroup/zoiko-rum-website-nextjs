import React from "react";
import Image from "next/image";

const REPORTING_QUESTIONS = [
  {
    title: "What can teams see?",
    description:
      "Sourcing activity, approval progress and engagement records are areas to discuss. Which ones are available has to be confirmed.",
    linkLabel: "See example areas",
    href: "#example-areas",
  },
  {
    title: "Who can access reports?",
    description:
      "Viewing and exporting should both depend on a person’s role, their organization and why they need the data.",
    linkLabel: "See roles and limits",
    href: "#roles-and-limits",
  },
  {
    title: "How can data be shared?",
    description:
      "Look for controlled exports, removal of sensitive fields and a record of who received what.",
    linkLabel: "See how an export could work",
    href: "#controlled-export",
  },
];

export default function ReportingThreeQuestions() {
  return (
    <section className="w-full bg-white py-14 lg:py-[72px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <div className="flex flex-col">
          {REPORTING_QUESTIONS.map((item, idx) => (
            <div
              key={item.title}
              className={`grid grid-cols-1 lg:grid-cols-[480px_1fr] gap-6 lg:gap-[56px] py-[34px] items-start ${
                idx > 0 ? "border-t-[0.8px] border-[#C6CCC7]" : ""
              }`}
            >
              <h2 className="text-[28px] sm:text-[34px] font-bold leading-[1.24] lg:leading-[42px] tracking-[-0.748px] text-[#14202B]">
                {item.title}
              </h2>

              <div className="flex flex-col items-start">
                <p className="text-[18px] sm:text-[20px] font-normal leading-[31px] text-[#2F3E4A]">
                  {item.description}
                </p>

                <a
                  href={item.href}
                  className="group mt-[8px] inline-flex items-center gap-[9px] min-h-[44px] text-[16.5px] font-semibold leading-[24.75px] text-[#085651] hover:underline"
                >
                  <span>{item.linkLabel}</span>
                  <Image
                    src="/images/enterprise-reporting-and-exports/icon-arrow-question.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="w-[14px] h-[14px] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
