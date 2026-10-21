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

// Eyebrow + H2 on the left (7 of 12 columns on desktop), optional aside on the
// right (columns 9-12), bottom aligned. Stacks on mobile.
function SectionHead({
  eyebrow,
  title,
  aside,
  tone,
  titleClassName = H2,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  aside?: ReactNode;
  tone?: EyebrowTone;
  titleClassName?: string;
}) {
  return (
    <div className="flex flex-col gap-[18.9px] lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6">
      <div className="flex flex-col gap-[19px] lg:col-span-7 lg:gap-5">
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2 className={titleClassName}>{title}</h2>
      </div>
      {aside ? <div className="lg:col-[9/span_4]">{aside}</div> : null}
    </div>
  );
}

type PillTone = "green" | "amber" | "neutral";

type PillSize = "sm" | "md" | "lg";

const PILL_TONES: Record<PillTone, string> = {
  green: "border-[#b9d7d2] bg-[#e1eeeb] text-[#0a6660]",
  amber: "border-[#e7d5b3] bg-[#f4ead7] text-[#8a5a12]",
  neutral: "border-[#e2ddd3] text-[#565d67]",
};

const PILL_SIZES: Record<PillSize, string> = {
  sm: "px-2 pb-[2.05px] pt-px text-[11px] leading-[17px]",
  md: "pb-[3px] pl-[6px] pr-[9px] pt-[3px] text-[12px] leading-[18.6px]",
  lg: "pb-[3px] pl-[6px] pr-[9px] pt-[3px] text-[14px] leading-[21px]",
};

function StatusPill({
  tone,
  size = "md",
  className = "",
  children,
}: {
  tone: PillTone;
  size?: PillSize;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border font-semibold ${PILL_TONES[tone]} ${PILL_SIZES[size]} ${className}`}
    >
      {children}
    </span>
  );
}

const STATES = [
  "Not applicable",
  "Estimated",
  "Current",
  "Changed — review",
  "Processing",
  "Recorded",
  "Adjusted",
  "Unknown",
] as const;

const ACTIVE_STATE = "Estimated";

const ROWS = [
  { label: "Payer", value: "[Per source configuration]" },
  { label: "Amount / currency", value: "[Value] [CUR] · estimate" },
  { label: "Source", value: "Pricing config v[n]" },
  { label: "Currentness", value: "Calculated [timestamp]" },
] as const;

export default function FeesBillingEstimateVsFinal() {
  return (
    <section id="estimate" className="scroll-mt-[118px] px-5 pt-2 lg:px-12 lg:pt-[72px]">
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-16 lg:px-8">
        <SectionHead
          eyebrow="Estimate vs final"
          title={
            <>
              A current preview is not
              <br />
              <span className={TEAL}>a final recorded charge.</span>
            </>
          }
          aside={
            <p className="text-[16px] leading-[24.8px] text-[#565d67]">
              Switch the preview state to see how each is labelled.
            </p>
          }
        />

        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6">
          <div className="flex flex-col overflow-hidden rounded-[26px] border border-[#141a21]/[0.07] bg-white pb-[18px] shadow-[0px_40px_70px_-46px_rgba(15,21,27,0.4)] lg:col-span-7">
            <div className="flex flex-col items-start justify-center gap-[10px] border-b border-[#e2ddd3] bg-[#f6f4ef] px-[22px] py-4 lg:flex-row lg:items-center lg:justify-between">
              <h3 className="text-[16px] font-semibold leading-[24.8px] text-[#141a21]">
                Current fee preview · M2 release
              </h3>
              <StatusPill tone="neutral">Estimated</StatusPill>
            </div>

            <ul className="flex flex-wrap gap-x-2 gap-y-[6px] border-b border-[#e2ddd3] px-[22px] pb-[15px] pt-[14px]">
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

            <dl className="flex flex-col gap-[2px] px-[22px] py-4">
              {ROWS.map((row, index) => (
                <div
                  key={row.label}
                  className={`flex items-center justify-between gap-[10px] py-2 ${
                    index < ROWS.length - 1 ? "border-b border-dashed border-[#e2ddd3]" : ""
                  }`}
                >
                  <dt className="text-[13.5px] leading-[20.93px] text-[#565d67]">{row.label}</dt>
                  <dd className="text-right text-[13.5px] font-[540] leading-[20.93px] text-[#141a21]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mx-[22px] rounded-[12px] border border-[#e7d5b3] bg-[#f4ead7] px-3 py-[9.5px] text-[13.5px] leading-[20.25px] text-[#4a3509]">
              This value can still change before final calculation or recording.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:sticky lg:top-24 lg:col-[9/span_4]">
            <div className="relative h-[240px] overflow-hidden rounded-[24px] bg-[#d9d3c8]">
              <Image
                src="/images/fees-billing/estimate-man-at-desk-by-window-desktop.webp"
                alt="A buyer reviewing a fee preview"
                fill
                sizes="(min-width: 1024px) 411px, 0px"
                className="hidden object-cover lg:block"
              />
              <Image
                src="/images/fees-billing/person-at-laptop-in-loft.webp"
                alt="A buyer reviewing a fee preview"
                fill
                sizes="(max-width: 1023px) 372px, 0px"
                className="object-cover lg:hidden"
              />
            </div>
            <div className="flex flex-col gap-[3.5px] rounded-[18px] border border-[#e2ddd3] bg-white px-[18px] py-4">
              <p
                className={`${MONO} pb-[0.75px] text-[10.5px] font-medium uppercase leading-[15.75px] tracking-[1.26px] text-[#0a6660]`}
              >
                Never implies
              </p>
              <p className="text-[14px] leading-[21px] text-[#141a21]">A final amount.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
