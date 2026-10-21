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

// Full-width white / beige section shells.
const WHITE_SECTION =
  "border-y border-[#e2ddd3] bg-white py-16 lg:px-12 lg:py-32";

const CONTAINER = "mx-auto w-full max-w-[1344px] px-5 lg:px-8";

type IconProps = { className?: string };

function CheckIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" className={`shrink-0 ${className}`}>
      <path
        d="M3.33333 8.33333L6.33333 11.3333L12.6667 5"
        stroke="currentColor"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const PROGRESS = ["Review", "Submitting", "Processing", "Released"] as const;

const NOTES = [
  "The server re-checks version, authority, blockers and idempotency immediately before the command.",
  "Submitted and Processing are not Released.",
  "After a timeout or reconnect, the existing operation is reused — never duplicated.",
] as const;

const ROWS: readonly { label: string; value: string; tag?: string }[] = [
  { label: "Milestone / version", value: "M2 · Build · v4" },
  { label: "Release amount", value: "12,000.00 EXA ", tag: "Illustrative" },
  { label: "Fee / billing effect", value: "[Authoritative effect] · Estimate" },
  { label: "Authority", value: "You · release authority · approval granted (v4)" },
  { label: "Active blockers", value: "None" },
  { label: "Confirming source", value: "Payment provider (safe reference)" },
];

const ROW = "flex flex-col items-start gap-1 py-2 lg:flex-row lg:items-center lg:gap-[10px]";
const LABEL = "text-[13.5px] leading-[20.93px] text-[#565d67] lg:w-[170px] lg:shrink-0";
const VALUE = "text-[13.5px] font-[540] leading-[20.93px] text-[#141a21]";

export default function ReleasesReview() {
  return (
    <section id="review" className={`scroll-mt-[118px] ${WHITE_SECTION}`}>
      <div className={`${CONTAINER} flex flex-col gap-16`}>
        <SectionHead
          eyebrow="Review release"
          title={
            <>
              Review the exact<BrM /> amount,<BrD /> authority<BrM /> and conditions<br />{" "}
              <span className={TEAL}>before submitting.</span>
            </>
          }
          aside={
            <p className="text-[16px] leading-[24.8px] text-[#565d67]">
              Try it: submit, simulate a reconnect, or change the context mid-review.
            </p>
          }
        />

        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6">
          {/* Review card */}
          <div className="overflow-hidden rounded-[28px] border border-[#141a21]/[0.07] bg-white shadow-[0px_40px_70px_-46px_rgba(15,21,27,0.4)] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-x-[10px] gap-y-[10px] border-b border-[#e2ddd3] bg-[#f6f4ef] px-[22px] py-4">
              <h3 className="text-[16.5px] font-semibold leading-[25.58px] text-[#141a21]">
                Release review · M2 · v4
              </h3>
              <StatusPill tone="neutral">Ready for review</StatusPill>
            </div>

            <ol className="flex flex-wrap gap-[6px] px-[22px] pt-[14px]" aria-label="Operation progress">
              {PROGRESS.map((step, index) => (
                <li
                  key={step}
                  aria-current={index === 0 ? "step" : undefined}
                  className={`rounded-full border px-[10px] pb-[0.59px] ${
                    index === 0 ? "border-[#141a21] bg-[#141a21]" : "border-[#d3ccbf]"
                  }`}
                >
                  <span className="block rounded-full border border-[#d3ccbf] px-[10px] py-[2.5px] text-[12px] leading-[18.6px] text-[#565d67]">
                    {step}
                  </span>
                </li>
              ))}
            </ol>

            <dl className="flex flex-col gap-[2px] px-[22px] py-[18px]">
              {ROWS.map((row, index) => (
                <div
                  key={row.label}
                  className={`${ROW} ${index < ROWS.length - 1 ? "border-b border-dashed border-[#e2ddd3]" : ""}`}
                >
                  <dt className={LABEL}>{row.label}</dt>
                  <dd className="flex items-end">
                    <span className={VALUE}>{row.value}</span>
                    {row.tag ? (
                      <MonoTag semibold className="py-[0.5px]">
                        {row.tag}
                      </MonoTag>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-col items-start justify-center gap-[10px] border-t border-[#e2ddd3] bg-[#fcfbf9] px-[22px] py-4 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-[213.41px] lg:gap-y-[10px]">
              <div className="flex flex-col items-start gap-2 pr-[147.06px] lg:flex-row lg:flex-wrap lg:pr-0">
                {["Simulate context change", "Simulate reconnect"].map((label) => (
                  <span
                    key={label}
                    className="flex min-h-[36px] items-center justify-center rounded-[9px] border border-[#d3ccbf] bg-white px-3 text-[13px] font-[540] leading-[20.15px] text-[#141a21]"
                  >
                    {label}
                  </span>
                ))}
              </div>
              <span className="flex min-h-[46px] items-center justify-center rounded-[10px] bg-[#0a6660] px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-white">
                Submit release
              </span>
            </div>
          </div>

          {/* Photo + guarantees */}
          <div className="flex flex-col gap-3 lg:sticky lg:top-24 lg:col-[9/span_4]">
            <div className="relative h-[240px] overflow-hidden rounded-[24px] bg-[#d9d3c8]">
              <Image
                src="/images/releases/review-team-meeting-with-laptop.webp"
                alt="A release review on a laptop"
                fill
                sizes="(min-width: 1024px) 411px, 0px"
                className="hidden object-cover lg:block"
              />
              <Image
                src="/images/releases/state-release-hands-typing-on-laptop.webp"
                alt="A release review on a laptop"
                fill
                sizes="(max-width: 1023px) 100vw, 0px"
                className="object-cover lg:hidden"
              />
            </div>
            <ul className="flex flex-col gap-2 rounded-[22px] border border-[#141a21]/[0.07] bg-white p-[18px]">
              {NOTES.map((note) => (
                <li key={note} className="flex items-start gap-4">
                  <span className="flex h-[18px] w-4 shrink-0 items-start pt-[2px] text-[#0a6660]">
                    <CheckIcon />
                  </span>
                  <span className="min-w-px flex-1 text-[14px] leading-[20.3px] text-[#2a313a]">
                    {note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
