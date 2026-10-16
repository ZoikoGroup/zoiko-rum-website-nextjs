import Image from "next/image";
import Lines from "./Lines";

const stages = ["Define need", "Discover", "Evaluate", "Authorize", "Contract", "Deliver", "Pay", "Retain"];

const mono = "font-[family-name:var(--font-geist-mono)]";
const stageText = `absolute top-1/2 -translate-y-1/2 whitespace-nowrap ${mono} text-[16.5px] uppercase leading-[25.58px] tracking-[2.31px] text-[#2a313a]`;

export default function RequestDemoLifecycle() {
  return (
    <section
      id="lifecycle"
      className="scroll-mt-40 border-y border-[#e2ddd3] bg-white pb-16 pt-20 lg:px-12 lg:py-32"
    >
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-[18px] px-5 lg:px-8">
        <div className="flex flex-col gap-[18.87px] lg:gap-[20.01px]">
          <div className={`flex items-center gap-[10px] ${mono} text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660]`}>
            <span className="h-px w-[18px] shrink-0 bg-[#0a6660]" />
            <span className="whitespace-nowrap">Governed engagement lifecycle</span>
          </div>
          <h2 className="text-[34px] font-semibold leading-[35.36px] tracking-[-1.19px] text-[#141a21] lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.89px]">
            <span className="hidden lg:inline">
              From sourcing to evidence
              <br />— <span className="text-[#0a6660]">in one governed flow.</span>
            </span>
            <span className="lg:hidden">
              From sourcing to
              <br />
              evidence — <span className="text-[#0a6660]">in one</span>
              <br />
              <span className="text-[#0a6660]">governed flow.</span>
            </span>
          </h2>
        </div>

        <div role="tablist" aria-label="Lifecycle stages" className="flex flex-wrap items-start gap-2 pt-[46px]">
          {stages.map((stage, i) => {
            const selected = i === 0;
            return (
              <button
                key={stage}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="lifecycle-panel"
                id={`lifecycle-tab-${i + 1}`}
                tabIndex={selected ? 0 : -1}
                className={`flex min-h-[46px] items-center gap-[10px] rounded-full border py-[5px] pl-[6px] pr-4 ${
                  selected ? "border-[#141a21] bg-[#141a21]" : "border-[#d3ccbf] bg-white"
                }`}
              >
                <span
                  className={`flex size-[34px] shrink-0 items-center justify-center rounded-full ${mono} text-[11px] font-semibold leading-[17px] ${
                    selected ? "bg-[#0a6660] text-white" : "bg-[#efece5] text-[#565d67]"
                  }`}
                >
                  {i + 1}
                </span>
                <span className={`text-[14px] font-semibold leading-[21.7px] ${selected ? "text-white" : "text-[#141a21]"}`}>
                  {stage}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id="lifecycle-panel"
          aria-labelledby="lifecycle-tab-1"
          className="flex flex-col overflow-clip rounded-[26px] border border-[#141a21]/[0.07] bg-white lg:grid lg:h-[282px] lg:grid-cols-12"
        >
          <div className="relative h-[220px] shrink-0 bg-[#d9d3c8] lg:col-[8/span_5] lg:row-start-1 lg:h-[280px]">
            <Image
              src="/images/request-demo/lifecycle-define-need.webp"
              alt=""
              width={1100}
              height={576}
              sizes="533px"
              className="hidden size-full object-cover lg:block"
            />
          </div>
          <div className="flex flex-col justify-center gap-[10.8px] p-[34px] lg:col-[1/span_7] lg:row-start-1 lg:gap-[11px] lg:py-[79.19px]">
            <div className="relative h-[51.13px] lg:h-[25.56px]">
              <span className="absolute left-0 top-1/2 h-px w-[11.59px] bg-[#2a313a] lg:w-[18px]" />
              <span className={`${stageText} left-[21.59px] lg:left-[28px]`}>
                <Lines d={["Stage 0"]} m={["Stage", "0"]} />
              </span>
              <span className={`${stageText} left-[92.66px] lg:left-[123.48px]`}>1</span>
              <span className={`${stageText} left-[114.88px] lg:left-[145.7px]`}>
                <Lines d={["· what the demo shows"]} m={["· what the", "demo shows"]} />
              </span>
            </div>
            <h3 className="text-[30px] font-semibold leading-[46.5px] tracking-[-0.75px] text-[#141a21]">Define need</h3>
            <p className="text-[16.5px] leading-[25.58px] text-[#2a313a]">
              <Lines
                d={["Structured requirement and sourcing context."]}
                m={["Structured requirement and sourcing", "context."]}
              />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
