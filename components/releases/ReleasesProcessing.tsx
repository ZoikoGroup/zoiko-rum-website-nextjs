import type { ReactNode } from "react";
import Image from "next/image";

const MONO = "font-[family-name:var(--font-geist-mono)]";

// 54px (desktop) / 34px (mobile) section heading, semibold, tight tracking.
const H2 =
  "text-[34px] leading-[35.36px] tracking-[-1.19px] lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.89px] font-semibold text-[#141a21]";

const TEAL = "text-[#0a6660]";

type EyebrowTone = "teal" | "mint" | "monte";

const EYEBROW_TONES: Record<EyebrowTone, { line: string; text: string }> = {
  teal: { line: "bg-[#0a6660]", text: "text-[#0a6660]" },
  mint: { line: "bg-[#9ed6cf]", text: "text-[#9ed6cf]" },
  monte: { line: "bg-[#7cc9c0]", text: "text-[#7cc9c0]" },
};

function Eyebrow({
  children,
  tone = "teal",
}: {
  children: ReactNode;
  tone?: EyebrowTone;
}) {
  const t = EYEBROW_TONES[tone];
  return (
    <div className="flex w-full items-center gap-[10px]">
      <span className={`block h-px w-[18px] shrink-0 ${t.line}`} />
      <p
        className={`${MONO} text-[12px] font-normal uppercase leading-[18.6px] tracking-[1.68px] ${t.text}`}
      >
        {children}
      </p>
    </div>
  );
}

const CONTAINER = "mx-auto w-full max-w-[1344px] px-5 lg:px-8";

const STATES = [
  "Not applicable",
  "Not ready",
  "Approval required",
  "On hold",
  "Ready for review",
  "Review stale",
  "Submitting",
  "Processing",
  "Released",
  "Partially released",
  "Failed",
  "Unknown / reconciling",
  "Reversed / adjusted",
] as const;

const ACTIVE_STATE = "Ready for review";

const MONO_LABEL = `${MONO} text-[10.5px] uppercase leading-[15.75px] tracking-[1.05px] text-[#6b717a]`;

export default function ReleasesProcessing() {
  return (
    <section
      id="states"
      className="scroll-mt-[118px] py-16 lg:px-12 lg:pb-[86.01px] lg:pt-[86.22px]"
    >
      <div className={`${CONTAINER} flex flex-col gap-16`}>
        <div className="flex w-full flex-col gap-[19px] lg:w-[736.66px] lg:gap-5">
          <Eyebrow>Processing &amp; confirmation</Eyebrow>
          <h2 className={H2}>
            <span className="whitespace-nowrap">A submitted command is</span>
            <br /> not <span className={TEAL}>a confirmed release.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-7 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6 lg:gap-y-0">
          <div className="flex flex-col gap-[14px] lg:col-span-7 lg:pb-[12.77px]">
            <ul className="flex flex-wrap gap-x-2 gap-y-[6px]">
              {STATES.map((state) => {
                const active = state === ACTIVE_STATE;
                return (
                  <li
                    key={state}
                    aria-current={active ? "true" : undefined}
                    className={`flex min-h-[38px] items-center justify-center whitespace-nowrap rounded-[10px] border px-3 text-[13px] leading-[20.15px] ${
                      active
                        ? "border-[#141a21] bg-[#141a21] text-white"
                        : "border-[#d3ccbf] bg-white text-[#2a313a]"
                    }`}
                  >
                    {state}
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
              <div className="flex flex-col gap-[2.875px] rounded-2xl border border-[#e2ddd3] bg-white px-4 pb-5 pt-[15px] lg:flex-1">
                <p className={`${MONO_LABEL} pb-[0.75px]`}>Definition</p>
                <p className={`${MONO_LABEL} pb-[0.625px]`}>
                  Dependencies current; authorized review allowed.
                </p>
              </div>
              <div className="flex flex-col gap-[3px] rounded-2xl border border-[#e2ddd3] bg-white px-4 pb-5 pt-[15px] lg:flex-1">
                <p className={`${MONO_LABEL} pb-[0.75px]`}>UI rule</p>
                <p className={`${MONO_LABEL} pb-[0.75px]`}>Prominent but non-final CTA.</p>
              </div>
            </div>

            <div className="flex flex-col gap-[4.795px] rounded-[18px] border border-[#e2ddd3] bg-white px-5 py-[18px]">
              <p
                className={`${MONO} text-[10.5px] font-medium uppercase leading-[16.8px] tracking-[1.26px] text-[#6b717a]`}
              >
                Positive-state guardrail
              </p>
              <p className="text-[13.5px] leading-[21.6px] text-[#2a313a]">
                Ready for review and Released are always tied to current source versions and
                timestamps. Stale, unavailable or conflicted state cannot stay green or authorize a
                financial action.
              </p>
            </div>
          </div>

          <div className="relative h-[260px] min-h-[260px] overflow-hidden rounded-[28px] bg-[#d9d3c8] lg:col-[8/span_5] lg:h-[360px] lg:min-h-[360px]">
            <Image
              src="/images/releases/processing-modern-office-interior.webp"
              alt="An office where payments are confirmed"
              fill
              sizes="(min-width: 1024px) 519px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
