import type { ReactNode } from "react";
import Image from "next/image";

const MONO = "font-[family-name:var(--font-geist-mono)]";

// 54px (desktop) / 34px (mobile) section heading, semibold, tight tracking.
const H2 =
  "text-[34px] leading-[35.36px] tracking-[-1.19px] lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.89px] font-semibold text-[#141a21]";

const TEAL = "text-[#0a6660]";

// Line breaks that only apply to one layout (Figma breaks headings differently
// in the 412px and 1440px frames).
const BrM = () => <br className="lg:hidden" />;

const BrD = () => <br className="hidden lg:inline" />;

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

type Entry = {
  tag: string;
  title: string;
  note: string;
  badge?: { tone: "neutral" | "green" | "amber"; label: string };
};

const TIMELINE: readonly Entry[] = [
  {
    tag: "[t1]",
    title: "Fee preview shown",
    note: "Pricing v[n] · before commitment",
    badge: { tone: "neutral", label: "Estimate" },
  },
  {
    tag: "[t2]",
    title: "Context changed",
    note: "Payment method changed · old preview invalidated",
    badge: { tone: "amber", label: "Changed — review required" },
  },
  {
    tag: "[t3]",
    title: "Fee recorded",
    note: "Billing source · safe reference",
    badge: { tone: "green", label: "Recorded" },
  },
  {
    tag: "[t4]",
    title: "Engagement value refunded",
    note: "Refund workflow — fees not automatically reversed",
  },
  {
    tag: "[t5]",
    title: "Credit recorded",
    note: "Only if the source confirms · linked to the original record",
    badge: { tone: "neutral", label: "Adjusted" },
  },
];

export default function FeesBillingAdjustments() {
  return (
    <section id="adjustments" className="scroll-mt-[118px] px-5 pt-2 lg:px-12 lg:pt-[72px]">
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-16 lg:px-8">
        <div className="flex w-full flex-col gap-[19px] lg:w-[736.66px] lg:gap-5">
          <Eyebrow>Changes &amp; adjustments</Eyebrow>
          <h2 className={H2}>
            A refund and a<BrM /> fee reversal<BrD /> <span className={TEAL}>are<BrM /> different states.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6">
          <div className="relative h-[300px] min-h-[300px] overflow-hidden rounded-[28px] bg-[#d9d3c8] lg:col-span-5 lg:h-[420px] lg:min-h-[420px]">
            <Image
              src="/images/fees-billing/adjustments-man-in-black-at-laptop-desktop.webp"
              alt="A finance reviewer checking adjustments"
              fill
              sizes="(min-width: 1024px) 519px, 0px"
              className="hidden object-cover lg:block"
            />
            <Image
              src="/images/fees-billing/adjustments-two-people-in-lounge-mobile.webp"
              alt="A finance reviewer checking adjustments"
              fill
              sizes="(max-width: 1023px) 372px, 0px"
              className="object-cover lg:hidden"
            />
          </div>

          <ol className="flex flex-col lg:col-[6/span_7] lg:pb-[59.2px]">
            {TIMELINE.map((entry, index) => {
              const last = index === TIMELINE.length - 1;
              return (
                <li
                  key={entry.tag}
                  className={`relative flex items-start gap-[11px] lg:gap-[14px] ${last ? "" : "pb-[22px]"}`}
                >
                  <span
                    className={`${MONO} w-[70px] shrink-0 pb-[28.3px] pt-[2.5px] text-[11.5px] leading-[17.83px] text-[#565d67] lg:w-[100px]`}
                  >
                    {entry.tag}
                  </span>
                  <span className="flex h-[23px] w-6 shrink-0 items-start pl-[3px] pt-[2px] lg:w-[21px] lg:pl-0">
                    <span className="block size-[21px] rounded-[10.5px] border-2 border-[#0a6660] bg-[#f6f4ef]" />
                  </span>
                  <div className="flex min-w-px flex-1 flex-col gap-[3px] lg:pl-px">
                    <div className="flex flex-wrap items-start gap-x-2 gap-y-[11.8px] pt-[2.59px] lg:gap-y-2">
                      <p className="text-[16px] font-semibold leading-[24.8px] text-[#141a21]">
                        {entry.title}
                      </p>
                      {entry.badge ? (
                        <StatusPill tone={entry.badge.tone} size="lg">
                          {entry.badge.label}
                        </StatusPill>
                      ) : null}
                    </div>
                    <p className="text-[14px] leading-[21px] text-[#565d67]">{entry.note}</p>
                  </div>
                  {last ? null : (
                    <span className="absolute bottom-0 left-[90px] top-6 w-px bg-[#d3ccbf] lg:left-[124px]" />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
