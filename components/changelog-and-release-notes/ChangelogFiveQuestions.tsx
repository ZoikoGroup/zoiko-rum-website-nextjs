import React from "react";

const FIVE_QUESTIONS = [
  {
    question: "What changed?",
    answer: "A plain description of the new behavior or documentation.",
  },
  {
    question: "Who is affected?",
    answer: "The versions, environments and integrations it applies to.",
  },
  {
    question: "What should I do?",
    answer: "Clear steps, or a statement that no action is expected.",
  },
  {
    question: "When does it apply?",
    answer: "The confirmed dates, kept separate from the publication date.",
  },
  {
    question: "Where can I check?",
    answer: "Links to the documentation or migration guidance.",
  },
];

export default function ChangelogFiveQuestions() {
  return (
    <section className="w-full py-16 lg:py-[88px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[80px]">
        <h2 className="text-3xl sm:text-[44px] font-bold leading-[1.12] lg:leading-[49px] tracking-[-0.968px] text-[#14202B]">
          What every update tells you
        </h2>

        <p className="mt-[14px] max-w-[680px] text-[18px] sm:text-[21px] font-normal leading-[32px] text-[#4B5763]">
          Each release note answers the same five questions, in the same order.
        </p>

        <ol className="mt-[40px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[28px]">
          {FIVE_QUESTIONS.map((item) => (
            <li
              key={item.question}
              className="border-t-[1.6px] border-[#0B6E69] pt-[18px]"
            >
              <h3 className="pt-[6px] text-[21px] font-bold leading-[28px] tracking-[-0.21px] text-[#14202B]">
                {item.question}
              </h3>
              <p className="mt-[6px] text-[16.5px] font-normal leading-[26px] text-[#4B5763]">
                {item.answer}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
