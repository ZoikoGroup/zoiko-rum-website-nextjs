import type { ReactNode } from "react";
import Link from "next/link";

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

type IconProps = { className?: string };

function ArrowRightIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" className={`shrink-0 ${className}`}>
      <path
        d="M3.33333 8H12.6667M8.66667 12L12.6667 8L8.66667 4"
        stroke="currentColor"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DocIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" className={`shrink-0 ${className}`}>
      <path
        d="M4.66667 2H9.33333L12 4.66667V14H4.66667V2Z"
        stroke="currentColor"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.33333 2V4.66667H12M6.66667 8H10M6.66667 10.6667H10"
        stroke="currentColor"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type RecordItem = {
  title: string;
  sub: string;
  tone: "green" | "amber" | "neutral";
  status: string;
};

const RECORDS: readonly RecordItem[] = [
  { title: "Fee record · M1 release", sub: "Fee / charge · [date]", tone: "green", status: "Recorded" },
  { title: "Receipt · M1 funding", sub: "Billing document · [date]", tone: "green", status: "Available" },
  { title: "Fee preview · M2 release", sub: "Preview · [date]", tone: "neutral", status: "Estimate" },
  { title: "Credit · M1 fee", sub: "Adjustment · [date]", tone: "neutral", status: "Adjusted" },
  { title: "Charge · provider", sub: "Provider charge · [date]", tone: "amber", status: "Processing" },
];

const DETAIL_ROWS = [
  { label: "Type", value: "Fee / charge" },
  { label: "State", value: "Recorded" },
  { label: "Source / version", value: "Billing source · pricing v[n]" },
] as const;

const SELECTED = 0;

export default function FeesBillingRecords() {
  return (
    <section
      id="records"
      className="scroll-mt-[118px] border-y border-[#e2ddd3] bg-white pb-16 pt-[72px] lg:px-12 lg:pb-32 lg:pt-[200px]"
    >
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-16 px-5 lg:px-8">
        <SectionHead
          eyebrow="Billing records"
          title={
            <>
              Know what was
              <br />
              recorded — <span className={TEAL}>and keep</span>
              <br />
              <span className={TEAL}>payment state separate.</span>
            </>
          }
          aside={
            <p className="text-[16px] leading-[24.8px] text-[#565d67]">
              Select a record. Synthetic data, safe references only.
            </p>
          }
        />

        <div className="flex flex-col overflow-hidden rounded-[26px] border border-[#141a21]/[0.07] bg-white lg:flex-row lg:items-start">
          <ul className="flex w-full flex-col border-b border-[#e2ddd3] lg:min-w-px lg:flex-1 lg:border-b-0 lg:border-r lg:pb-[48.99px]">
            {RECORDS.map((record, index) => (
              <li
                key={record.title}
                aria-current={index === SELECTED ? "true" : undefined}
                className={`flex min-h-[64px] items-center gap-3 px-5 pb-[14px] pt-[13px] ${
                  index === SELECTED ? "bg-[#e1eeeb]" : ""
                } ${index < RECORDS.length - 1 ? "border-b border-[#e2ddd3]" : "lg:border-b-0"}`}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#efece5] text-[#2a313a]">
                  <DocIcon />
                </span>
                <span className="flex min-w-px flex-1 flex-col gap-[3.5px] pb-[2.3px] lg:gap-[5.5px] lg:pb-[1.84px]">
                  <span className="text-[14.5px] font-semibold leading-[22.48px] text-[#141a21]">
                    {record.title}
                  </span>
                  <span className="text-[12px] leading-[18.6px] text-[#565d67]">{record.sub}</span>
                </span>
                <StatusPill tone={record.tone}>{record.status}</StatusPill>
              </li>
            ))}
          </ul>

          <aside className="flex w-full flex-col gap-[10px] bg-[#fcfbf9] p-5 lg:w-[340px] lg:shrink-0">
            <h4
              className={`${MONO} text-[10.5px] font-medium uppercase leading-[16.27px] tracking-[1.05px] text-[#6b717a]`}
            >
              Record detail
            </h4>
            <p className="text-[17px] font-[580] leading-[26.35px] text-[#141a21]">
              Fee record · M1 release
            </p>
            <dl className="flex flex-col gap-[10px]">
              {DETAIL_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-[10px] border-b border-dashed border-[#e2ddd3] py-2"
                >
                  <dt className="text-[13.5px] leading-[20.93px] text-[#565d67]">{row.label}</dt>
                  <dd className="text-right text-[13.5px] font-[540] leading-[20.93px] text-[#141a21]">
                    {row.value}
                  </dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-[10px] border-b border-dashed border-[#e2ddd3] py-2">
                <dt className="text-[13.5px] leading-[20.93px] text-[#565d67]">Reference</dt>
                <dd
                  className={`${MONO} rounded-md bg-[#efece5] px-[7px] py-px text-[12px] leading-[18.6px] text-[#565d67]`}
                >
                  fee_•••• 21
                </dd>
              </div>
            </dl>
            <p className="mt-[6px] rounded-xl border border-[#b9d7d2] bg-[#e1eeeb] px-3 py-[10px] text-[13.5px] leading-[20.25px] text-[#0d3f3b]">
              Recorded by the billing source. This does not mean the professional payout has
              settled.
            </p>
            <Link
              href="/payment-protection/support"
              className="flex min-h-[44px] items-center gap-2 text-[15px] font-[520] leading-[23.25px] text-[#141a21]"
            >
              Payment Support (safe references)
              <ArrowRightIcon className="h-4 w-4 text-[#0a6660]" />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
