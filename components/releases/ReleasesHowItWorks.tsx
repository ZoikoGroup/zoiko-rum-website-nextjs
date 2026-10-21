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

// Frosted white panel that sits over photography.
const GLASS =
  "backdrop-blur-[9px] bg-white/[0.93] border border-white/70 shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.4)]";

// Full-width white / beige section shells.
const WHITE_SECTION =
  "border-y border-[#e2ddd3] bg-white py-16 lg:px-12 lg:py-32";

const CONTAINER = "mx-auto w-full max-w-[1344px] px-5 lg:px-8";

const STEPS = [
  { title: "Confirm funding", owner: "Milestone Funding / Payments" },
  { title: "Accept the work", owner: "Milestones / acceptance authority" },
  { title: "Approve where required", owner: "Approval Workflows" },
  { title: "Review the packet", owner: "Releases" },
  { title: "Submit once", owner: "Releases / Payments" },
  { title: "Confirm & record", owner: "Payments / provider · Records" },
] as const;

const ACTIVE_STEP = 4; // index of "Submit once" (step 5 of 6)

export default function ReleasesHowItWorks() {
  return (
    <section id="how-it-works" className={`scroll-mt-[118px] ${WHITE_SECTION}`}>
      <div className={`${CONTAINER} flex flex-col gap-16`}>
        <div className="flex w-full flex-col gap-[19px] lg:w-[736.66px] lg:gap-5">
          <Eyebrow>How a release works</Eyebrow>
          <h2 className={H2}>
            Six steps, <span className={TEAL}>before and<br /> after you confirm.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-12 lg:gap-x-5">
          <ol className="flex flex-col gap-[6px] lg:col-span-5 lg:self-start">
            {STEPS.map((step, index) => {
              const active = index === ACTIVE_STEP;
              return (
                <li
                  key={step.title}
                  aria-current={active ? "step" : undefined}
                  className={`relative flex min-h-[72px] items-center gap-[14px] rounded-[18px] p-3 ${
                    active ? "bg-white shadow-[0px_18px_36px_-26px_rgba(15,21,27,0.35)]" : ""
                  }`}
                >
                  <span
                    className={`grid size-[52px] shrink-0 place-items-center rounded-2xl text-[18px] font-semibold leading-[27.9px] ${
                      active ? "bg-[#0a6660] text-white" : "bg-[#efece5] text-[#565d67]"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className="flex flex-col gap-[1.84px] pb-[1.8px] lg:gap-[3.84px] lg:pb-[1.35px]">
                    <span className="text-[17px] font-semibold leading-[26.35px] text-[#141a21]">
                      {step.title}
                    </span>
                    <span className="text-[13px] leading-[20.15px] text-[#565d67]">{step.owner}</span>
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="relative flex min-h-[400px] items-end overflow-hidden rounded-[30px] bg-[#d9d3c8] px-5 pb-5 pt-[134.89px] lg:col-[6/span_7] lg:h-[490.13px] lg:min-h-[480px] lg:pt-[271.51px]">
            <Image
              src="/images/releases/how-it-works-team-around-table.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 735px, 100vw"
              className="hidden object-cover opacity-95 lg:block"
            />
            <div className={`relative flex min-w-px flex-1 flex-col gap-[10px] rounded-[22px] p-[22px] ${GLASS}`}>
              <p
                className={`${MONO} pr-[75.95px] text-[15px] uppercase leading-[23.25px] tracking-[1.5px] text-[#2a313a] lg:pr-0`}
              >
                Step {ACTIVE_STEP + 1} of {STEPS.length} · owner: {STEPS[ACTIVE_STEP].owner}
              </p>
              <h3 className="text-[24px] font-semibold leading-[37.2px] tracking-[-0.48px] text-[#141a21]">
                {STEPS[ACTIVE_STEP].title}
              </h3>
              <p className="text-[15px] leading-[23.25px] text-[#2a313a]">
                An idempotent release command is accepted → Submitted / Processing.
              </p>
              <p className="rounded-[10px] border border-[#e7d5b3] bg-[#f4ead7] px-[10px] py-2 text-[13.5px] leading-[20.93px] text-[#4a3509]">
                Submitted is not confirmed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
