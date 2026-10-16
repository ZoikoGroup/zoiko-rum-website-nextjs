import Lines from "./Lines";

const items = [
  {
    d: ["The Privacy Notice opens without losing what you’ve", "entered."],
    m: ["The Privacy Notice opens without", "losing what you’ve entered."],
  },
  {
    d: ["Marketing consent is separate and never pre-", "selected."],
    m: ["Marketing consent is separate and", "never pre-selected."],
  },
  {
    d: ["Message text is never captured in analytics."],
    m: ["Message text is never captured in", "analytics."],
  },
  {
    d: ["A demo request creates no contract, purchasing,", "approval or payment authority."],
    m: ["A demo request creates no contract,", "purchasing, approval or payment", "authority."],
  },
];

function CheckIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" className="size-4">
      <path
        d="M3.33333 8.33333L6.33333 11.3333L12.6667 5"
        stroke="#9ED6CF"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function RequestDemoPrivacy() {
  return (
    <section id="privacy" className="scroll-mt-40">
      <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-20">
        <div className="flex flex-col gap-6 overflow-clip rounded-[32px] bg-[#0f151b] p-7 lg:grid lg:h-[394px] lg:grid-cols-12 lg:gap-x-6 lg:p-[44px]">
          <div className="flex flex-col gap-[15.4px] lg:col-span-7 lg:self-center">
            <div className="flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[16.5px] uppercase leading-[26.4px] tracking-[2.31px] text-[#9ed6cf]">
              <span className="h-px w-[18px] shrink-0 bg-[#9ed6cf]" />
              <span className="whitespace-nowrap">Privacy &amp; safe data</span>
            </div>
            <h2 className="text-[34px] font-semibold leading-[35.36px] tracking-[-1.088px] text-white lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.728px]">
              Share only the
              <br />
              context <span className="text-[#9ed6cf]">needed to</span>
              <br />
              <span className="text-[#9ed6cf]">route your request.</span>
            </h2>
            <p className="mt-[1.74px] text-[16.5px] leading-[26.4px] text-[#dce2e7] lg:mt-0">
              <Lines
                d={[
                  "Please do not include confidential client or matter information, identity documents,",
                  "credential files, payment details, passwords, health information or other sensitive personal",
                  "data. Use the message field only for high-level business context.",
                ]}
                m={[
                  "Please do not include confidential",
                  "client or matter information, identity",
                  "documents, credential files, payment",
                  "details, passwords, health information",
                  "or other sensitive personal data. Use",
                  "the message field only for high-level",
                  "business context.",
                ]}
              />
            </p>
          </div>

          <ul className="flex flex-col gap-2 lg:col-span-4 lg:col-start-9 lg:self-center">
            {items.map((item) => (
              <li
                key={item.d[0]}
                className="flex items-start gap-4 border-b border-[#2b3640] py-[10px]"
              >
                <span className="flex h-[18px] w-4 shrink-0 flex-col pt-[2px]">
                  <CheckIcon />
                </span>
                <p className="min-w-px flex-1 text-[14.5px] leading-[21px] text-[#dce2e7]">
                  <Lines d={item.d} m={item.m} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
