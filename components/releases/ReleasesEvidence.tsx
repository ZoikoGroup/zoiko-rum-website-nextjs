import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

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

const CONTAINER = "mx-auto w-full max-w-[1344px] px-5 lg:px-8";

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

type Entry = {
  tag: string;
  title: string;
  note: string;
  badge?: { tone: "neutral" | "green" | "amber"; label: string };
};

const TIMELINE: readonly Entry[] = [
  {
    tag: "[t1]",
    title: "Milestone accepted · v4",
    note: "Acceptance authority · exact version",
  },
  {
    tag: "[t2]",
    title: "Release approval granted",
    note: "Budget owner · Approval Workflows",
  },
  {
    tag: "[t3]",
    title: "Release command submitted",
    note: "Idempotent operation · actor authority recorded",
    badge: { tone: "neutral", label: "Submitted" },
  },
  {
    tag: "[t4]",
    title: "Release confirmed",
    note: "Payment provider · reconciled",
    badge: { tone: "green", label: "Source-confirmed" },
  },
  {
    tag: "[t5]",
    title: "Payout processing",
    note: "Payments & Payouts",
    badge: { tone: "amber", label: "Separate state" },
  },
];

export default function ReleasesEvidence() {
  return (
    <section
      id="records"
      className="scroll-mt-[118px] py-16 lg:px-12 lg:pb-[72px] lg:pt-[71.7px]"
    >
      <div className={`${CONTAINER} flex flex-col gap-16`}>
        <SectionHead
          eyebrow="Evidence & records"
          title={
            <>
              Important release<BrM /> decisions<BrD />{" "}
              <span className={TEAL}>
                remain<BrM /> explainable later.
              </span>
            </>
          }
          aside={
            <Link
              href="/records-and-exports"
              className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-[520] leading-[23.25px] text-[#141a21]"
            >
              Records &amp; Exports
              <ArrowRightIcon className="h-4 w-4 text-[#0a6660]" />
            </Link>
          }
        />

        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6">
          <div className="relative h-[300px] min-h-[300px] overflow-hidden rounded-[28px] bg-[#d9d3c8] lg:col-span-5 lg:h-[420px] lg:min-h-[420px]">
            <Image
              src="/images/releases/evidence-man-working-at-laptop-desktop.webp"
              alt="A modern building representing durable records"
              width={1200}
              height={800}
              sizes="630px"
              className="absolute left-[-25.65%] top-0 hidden h-full w-[121.39%] max-w-none object-cover lg:block"
            />
            <Image
              src="/images/releases/evidence-modern-house-at-dusk-mobile.webp"
              alt="A modern building representing durable records"
              fill
              sizes="(max-width: 1023px) 100vw, 0px"
              className="object-cover lg:hidden"
            />
          </div>

          <ol className="flex flex-col lg:col-[6/span_7] lg:pb-[66.4px]">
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
                  <div className="flex min-w-px flex-1 flex-col gap-[3px] pl-px">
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
