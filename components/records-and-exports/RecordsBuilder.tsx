import Image from "next/image";
import Lines from "@/components/request-demo/Lines";

const steps = [
  "Define scope",
  "Choose purpose / recipe",
  "Select records",
  "Validate permissions & source",
  "Review exclusions / redactions",
  "Choose export profile",
  "Review manifest preview",
  "Confirm & generate",
  "Retrieve / handoff",
];

const monoLabel =
  "font-[family-name:var(--font-geist-mono)] text-[10.5px] uppercase leading-[15.75px] tracking-[1.05px] text-[#6b717a]";

export default function RecordsBuilder() {
  return (
    <section
      id="builder"
      className="mt-[56px] scroll-mt-40 border-y border-[#e2ddd3] bg-white py-16 lg:mt-[0px] lg:px-12 lg:py-32"
    >
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-16 px-5 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col gap-[18.79px] lg:grid lg:h-[150.91px] lg:grid-cols-12 lg:items-end lg:gap-x-6 lg:gap-y-0">
          <div className="flex flex-col gap-[18.87px] lg:col-span-7 lg:gap-5">
            <div className="flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660]">
              <span className="h-px w-[18px] shrink-0 bg-[#0a6660]" />
              <span className="whitespace-nowrap">Product proof · package builder</span>
            </div>
            <h2 className="text-[34px] font-semibold leading-[35.36px] tracking-[-1.19px] text-[#141a21] lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.89px]">
              Explicit scope.
              <span className="lg:hidden">
                <br />
              </span>
              <span className="max-lg:hidden"> </span>
              <span className="text-[#0a6660]">
                Validated<span className="lg:hidden"> before</span>
                <br className="max-lg:hidden" />
                <span className="max-lg:hidden">before </span>
                <br className="lg:hidden" />
                anything is generated.
              </span>
            </h2>
          </div>
          <p className="max-w-[656.37px] text-[16.5px] leading-[25.58px] text-[#565d67] lg:col-span-4 lg:col-start-9">
            <Lines
              d={["Nine steps — no default “all accessible data.” Your tray", "currently holds 2 record(s)."]}
              m={["Nine steps — no default “all accessible data.”", "Your tray currently holds 2 record(s)."]}
            />
          </p>
        </div>

        {/* Builder UI (designed state: step 1 of 9) */}
        <div className="flex flex-col gap-6 lg:grid lg:h-[500px] lg:grid-cols-12 lg:items-start">
          <ol className="flex flex-col gap-1 lg:col-span-4">
            {steps.map((label, i) => {
              const active = i === 0;
              return (
                <li
                  key={label}
                  aria-current={active ? "step" : undefined}
                  className={`relative flex min-h-[52px] items-center gap-4 rounded-[14px] px-3 py-[10px] ${
                    active ? "bg-white shadow-[inset_0px_0px_0px_1px_#d3ccbf]" : ""
                  }`}
                >
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-2xl border font-[family-name:var(--font-geist-mono)] text-[11.5px] leading-[17.83px] ${
                      active
                        ? "border-[#0a6660] bg-[#0a6660] text-white"
                        : "border-[#d3ccbf] text-[#565d67]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-px flex-1 text-[14.5px] font-semibold leading-[22.48px] text-[#141a21]">
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="flex flex-col overflow-clip rounded-[28px] border border-[#141a21]/[0.07] bg-white shadow-[0px_40px_70px_-46px_rgba(15,21,27,0.4)] lg:col-span-8">
            <div className="flex items-center justify-between gap-[10px] border-b border-[#e2ddd3] bg-[#f6f4ef] px-5 py-[14px]">
              <span className="w-[62.45px] shrink-0 whitespace-nowrap text-[13px] leading-[20.15px] text-[#565d67]">
                Step 1 of 9
              </span>
              <span className="relative h-[6px] min-w-px max-w-[220px] flex-1 overflow-clip rounded-[3px] bg-[#efece5]">
                <span className="absolute inset-y-0 left-0 w-[11%] bg-[#0a6660]" />
              </span>
              <span className="rounded-[5px] border border-[#e7d5b3] bg-[#f4ead7] px-[6px] py-[2px] font-[family-name:var(--font-geist-mono)] text-[10px] uppercase leading-[15.5px] tracking-[0.8px] text-[#8a5a12]">
                Example
              </span>
            </div>

            <div className="flex min-h-[340px] flex-col lg:flex-row">
              <div className="flex min-w-px flex-1 flex-col gap-3 px-6 pb-[38.66px] pt-6 lg:pb-[101.16px]">
                <h3 className="text-[22px] font-semibold leading-[34.1px] tracking-[-0.33px] text-[#141a21]">
                  Define scope
                </h3>
                <div className="flex flex-col gap-3 lg:flex-row lg:justify-center">
                  <div className="flex flex-col gap-[2.75px] border-t border-[#d3ccbf] pb-1 pt-[9px] lg:min-w-px lg:flex-1">
                    <p className={`${monoLabel} pb-[0.75px]`}>Your decision</p>
                    <p className={monoLabel}>
                      <Lines
                        d={[
                          "Choose engagement, record family,",
                          "selected records or a date range",
                          "within allowed context.",
                        ]}
                        m={[
                          "Choose engagement, record family, selected",
                          "records or a date range within allowed",
                          "context.",
                        ]}
                      />
                    </p>
                  </div>
                  <div className="flex flex-col gap-[3px] border-t border-[#d3ccbf] pb-1 pt-[9px] lg:min-w-px lg:flex-1 lg:gap-[2.875px] lg:pb-[19.75px]">
                    <p className={`${monoLabel} pb-[0.75px]`}>System responsibility</p>
                    <p className={monoLabel}>
                      <Lines
                        d={["Resolve only records you may", "discover."]}
                        m={["Resolve only records you may discover."]}
                      />
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-[3.5px] rounded-[18px] border border-[#e2ddd3] bg-white px-[18px] py-4">
                  <p className="pb-[0.75px] font-[family-name:var(--font-geist-mono)] text-[10.5px] font-medium uppercase leading-[15.75px] tracking-[1.26px] text-[#0a6660]">
                    Guardrail
                  </p>
                  <p className="whitespace-nowrap text-[14px] leading-[21px] text-[#141a21]">
                    No default “all accessible data.”
                  </p>
                </div>
              </div>
              <div className="relative hidden h-[340px] w-[260px] shrink-0 overflow-clip border-l border-[#e2ddd3] bg-[#d9d3c8] lg:block">
                <Image
                  src="/images/records-and-exports/builder-evidence-package.webp"
                  alt=""
                  width={419}
                  height={550}
                  className="size-full object-cover"
                />
              </div>
            </div>

            <div className="flex items-start justify-between border-t border-[#e2ddd3] px-5 py-[14px]">
              <button
                type="button"
                className="flex min-h-9 items-center justify-center rounded-[9px] border border-[#d3ccbf] bg-white px-3 py-[6px] text-[13px] font-[540] leading-[20.15px] text-[#141a21]"
              >
                Back
              </button>
              <button
                type="button"
                className="flex min-h-9 items-center justify-center rounded-[9px] border border-[#141a21] bg-[#141a21] px-3 py-[6px] text-[13px] font-[540] leading-[20.15px] text-white"
              >
                Next step
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
