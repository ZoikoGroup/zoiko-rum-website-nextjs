import Lines from "@/components/request-demo/Lines";

type Step = {
  n: string;
  title: string;
  d: string[];
  m: string[];
  tag: string;
};

const STEPS: Step[] = [
  {
    n: "01",
    title: "Source",
    d: ["A specialist system owns the truth —", "Contracts, Approvals, Milestones and more."],
    m: ["A specialist system owns the truth — Contracts,", "Approvals, Milestones and more."],
    tag: "Source domain + object label",
  },
  {
    n: "02",
    title: "Projection",
    d: ["Records show the exact object, version and", "when the view was last confirmed."],
    m: ["Records show the exact object, version and when", "the view was last confirmed."],
    tag: "Version + currentness",
  },
  {
    n: "03",
    title: "Package",
    d: ["You choose why each record is included —", "scope and category, never “everything.”"],
    m: ["You choose why each record is included — scope", "and category, never “everything.”"],
    tag: "Package scope + category",
  },
  {
    n: "04",
    title: "Export",
    d: ["The export carries an ID, generation time", "and an included/excluded summary."],
    m: ["The export carries an ID, generation time and an", "included/excluded summary."],
    tag: "Manifest + profile",
  },
];

export default function RecordsLineage() {
  return (
    <section
      id="lineage"
      className="mt-[63px] w-full border-y border-[#e2ddd3] bg-white py-16 lg:mt-[59px] lg:h-[670px] lg:px-12 lg:py-32"
    >
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-6 px-5 lg:px-8">
        <div className="flex flex-col gap-[19.18px] lg:w-[736.66px] lg:gap-[20.01px]">
          <div className="flex items-center gap-[10px]">
            <span className="h-px w-[18px] bg-[#0a6660]" aria-hidden="true" />
            <p className="font-[family-name:var(--font-geist-mono)] text-[12px] leading-[18.6px] tracking-[1.68px] text-[#0a6660] uppercase">
              How record lineage works
            </p>
          </div>
          <h2 className="pb-[0.54px] text-[34px] leading-[35.36px] font-semibold tracking-[-1.19px] whitespace-nowrap text-[#141a21] lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.89px]">
            Source → projection
            <br className="lg:hidden" /> → package →{" "}
            <span className="text-[#0a6660]">export.</span>
          </h2>
        </div>

        <ol className="relative flex flex-col gap-7 pt-10 lg:flex-row lg:justify-center lg:gap-0">
          <span
            aria-hidden="true"
            className="absolute top-[86px] right-[6%] left-[6%] hidden h-[2px] lg:block"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #d3ccbf 0 8px, rgba(211,204,191,0) 8px 14px)",
            }}
          />
          {STEPS.map((s) => (
            <li key={s.n} className="relative h-[227.98px] w-full lg:min-w-px lg:flex-1">
              <div className="absolute top-0 left-[14px] flex size-[92px] items-center justify-center rounded-[28px] border border-[rgba(20,26,33,0.08)] bg-white shadow-[0px_18px_40px_-28px_rgba(15,21,27,0.3)]">
                <span className="text-[34px] leading-[52.7px] font-semibold tracking-[-1.36px] text-[#0a6660]">
                  {s.n}
                </span>
              </div>
              <h3 className="absolute top-[104px] right-[14px] left-[14px] text-[19px] leading-[29.45px] font-semibold whitespace-nowrap text-[#141a21]">
                {s.title}
              </h3>
              <p className="absolute top-[144.82px] right-[14px] left-[14px] text-[14.5px] leading-[21.75px] whitespace-nowrap text-[#565d67]">
                <Lines d={s.d} m={s.m} />
              </p>
              <span className="absolute top-[200.94px] left-[14px] rounded-[7px] border border-[#d3ccbf] bg-white px-2 pt-[3px] pb-[4.05px] font-[family-name:var(--font-geist-mono)] text-[11px] leading-[17px] whitespace-nowrap text-[#2a313a]">
                {s.tag}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
