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

// "ILLUSTRATIVE" / "SYNTHETIC EXAMPLE" amber mono tag.
function MonoTag({
  children,
  semibold = false,
  className = "",
}: {
  children: ReactNode;
  semibold?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`${MONO} inline-flex shrink-0 items-start rounded-[5px] border border-[#e7d5b3] bg-[#f4ead7] px-[6px] py-[2px] text-[10px] uppercase leading-[15.5px] tracking-[0.8px] text-[#8a5a12] ${
        semibold ? "font-semibold" : "font-normal"
      } ${className}`}
    >
      {children}
    </span>
  );
}

const CONTAINER = "mx-auto w-full max-w-[1344px] px-5 lg:px-8";

type Condition = {
  title: string;
  source: string;
  status: string;
  statusTone: "green" | "neutral";
  options: readonly [string, string];
  selected: 0 | 1;
};

const CONDITIONS: readonly Condition[] = [
  {
    title: "Funding confirmed",
    source: "Source: Payments / provider · Confirmed [t1]",
    status: "Confirmed",
    statusTone: "green",
    options: ["Confirmed", "Not confirmed"],
    selected: 0,
  },
  {
    title: "Milestone version current (v4)",
    source: "Source: Contracts / Milestones · Evaluated [t2]",
    status: "Current",
    statusTone: "green",
    options: ["Current", "Changed"],
    selected: 0,
  },
  {
    title: "Acceptance of v4",
    source: "Source: Milestones · Recorded [t3]",
    status: "Accepted",
    statusTone: "green",
    options: ["Accepted", "Pending"],
    selected: 0,
  },
  {
    title: "Release approval",
    source: "Source: Approval Workflows · Requested [t4]",
    status: "Required",
    statusTone: "neutral",
    options: ["Granted", "Required"],
    selected: 1,
  },
  {
    title: "Organization policy",
    source: "Source: Policy Engine · Evaluated [t2]",
    status: "Satisfied",
    statusTone: "green",
    options: ["Satisfied", "Blocked"],
    selected: 0,
  },
  {
    title: "Hold / dispute",
    source: "Source: Dispute Resolution · Checked [t5]",
    status: "None active",
    statusTone: "green",
    options: ["None active", "Hold active"],
    selected: 0,
  },
];

export default function ReleasesEligibility() {
  return (
    <section
      id="eligibility"
      className="scroll-mt-[118px] py-16 lg:px-12 lg:pb-[86.42px] lg:pt-[57.86px]"
    >
      <div className={`${CONTAINER} flex flex-col gap-16`}>
        <SectionHead
          eyebrow="Release eligibility"
          title={
            <>
              See what must be<BrM /> true{" "}
              <span className={TEAL}>
                before<BrD /> release<BrM /> can be reviewed.
              </span>
            </>
          }
          aside={
            <p className="text-[16px] leading-[24.8px] text-[#565d67]">
              Toggle each condition — readiness is never a guarantee that money has moved.
            </p>
          }
        />

        <div className="flex flex-col gap-7 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6 lg:gap-y-0">
          {/* Conditions card */}
          <div className="overflow-hidden rounded-[26px] border border-[#141a21]/[0.07] bg-white shadow-[0px_30px_60px_-44px_rgba(15,21,27,0.35)] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-x-[10px] gap-y-[10px] border-b border-[#e2ddd3] bg-[#f6f4ef] px-[22px] py-4">
              <h3 className="text-[16px] font-semibold leading-[24.8px] text-[#141a21]">
                Conditions · M2 v4
              </h3>
              <MonoTag>Synthetic example</MonoTag>
            </div>

            <ul>
              {CONDITIONS.map((row, index) => (
                <li
                  key={row.title}
                  className={`flex flex-col items-center gap-[6px] px-[22px] pb-[14px] pt-[13px] lg:flex-row lg:justify-center lg:gap-[14px] ${
                    index < CONDITIONS.length - 1 ? "border-b border-[#e2ddd3]" : ""
                  }`}
                >
                  <div className="flex w-full flex-col gap-[3.5px] pb-[2.3px] lg:flex-1 lg:gap-[5.5px] lg:pb-[3.05px]">
                    <p className="text-[14.5px] font-semibold leading-[22.48px] text-[#141a21]">
                      {row.title}
                    </p>
                    <p className="text-[12px] leading-[18.6px] text-[#565d67]">{row.source}</p>
                  </div>

                  <StatusPill tone={row.statusTone} className="w-full lg:w-auto">
                    {row.status}
                  </StatusPill>

                  <div
                    role="group"
                    aria-label={row.title}
                    className="flex w-full items-start gap-[2px] rounded-full bg-[#efece5] p-[3px] lg:w-auto"
                  >
                    {row.options.map((option, optionIndex) => {
                      const active = optionIndex === row.selected;
                      return (
                        <span
                          key={option}
                          className={`flex min-h-[34px] items-center justify-center whitespace-nowrap rounded-full px-[10px] text-[12px] leading-[18.6px] ${
                            active
                              ? "bg-white font-semibold text-[#141a21] drop-shadow-[0px_1px_1px_rgba(15,21,27,0.1)]"
                              : "text-[#565d67]"
                          }`}
                        >
                          {option}
                        </span>
                      );
                    })}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Release state + photo */}
          <div className="flex flex-col gap-[14px] lg:sticky lg:top-24 lg:col-[9/span_4]">
            <div className="rounded-[24px] bg-[#0f151b] p-[22px]">
              <p className="font-[family-name:var(--font-geist-mono)] text-[10.5px] uppercase leading-[16.27px] tracking-[1.26px] text-white/80">
                Release state
              </p>
              <h3 className="mt-2 text-[24px] font-semibold leading-[37.2px] tracking-[-0.48px] text-white">
                Approval required
              </h3>
              <p className="mt-[7.4px] text-[14.5px] leading-[21.75px] text-white">
                All other conditions are current. A release approval must be granted in Approval
                Workflows before review.
              </p>
            </div>
            <div className="relative h-[220px] overflow-hidden rounded-[22px] bg-[#d9d3c8]">
              <Image
                src="/images/releases/eligibility-team-around-desk-desktop.webp"
                alt="Release conditions reviewed at a desk"
                fill
                sizes="(min-width: 1024px) 411px, 0px"
                className="hidden object-cover lg:block"
              />
              <Image
                src="/images/releases/eligibility-person-at-desk-top-view-mobile.webp"
                alt="Release conditions reviewed at a desk"
                fill
                sizes="(max-width: 1023px) 100vw, 0px"
                className="object-cover lg:hidden"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
