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

const CONTAINER = "mx-auto w-full max-w-[1344px] px-5 lg:px-8";

type IconProps = { className?: string };

function ArrowRightSmallIcon({ className = "h-3 w-3" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 12 12" fill="none" className={`shrink-0 ${className}`}>
      <path
        d="M2.5 6H9.5M6.5 9L9.5 6L6.5 3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const STATES = [
  {
    n: "01",
    title: "Funding",
    text: "Required money state confirmed for the obligation.",
    src: "/images/releases/state-funding-person-at-laptop-in-loft.webp",
    alt: "A buyer funding a milestone",
  },
  {
    n: "02",
    title: "Acceptance",
    text: "Exact milestone version accepted — no money moves.",
    src: "/images/releases/state-acceptance-woman-in-red-sweater.webp",
    alt: "An approver accepting work",
  },
  {
    n: "03",
    title: "Approval",
    text: "Release/budget decision, where required.",
    src: "/images/releases/state-approval-person-at-table-with-teal-chairs.webp",
    alt: "A team reviewing approval",
  },
  {
    n: "04",
    title: "Release",
    text: "Authoritative source confirms the release.",
    src: "/images/releases/state-release-hands-typing-on-laptop.webp",
    alt: "A release confirmation on a laptop",
  },
  {
    n: "05",
    title: "Payout",
    text: "Professional settlement — a separate downstream state.",
    src: "/images/releases/state-payout-smiling-man-in-teal-jersey.webp",
    alt: "A professional checking payout",
  },
] as const;

export default function ReleasesStateSeparation() {
  return (
    <section
      id="separation"
      className="scroll-mt-[118px] py-16 lg:px-12 lg:pb-[52.4px] lg:pt-[52px]"
    >
      <div className={`${CONTAINER} flex flex-col gap-5`}>
        <SectionHead
          eyebrow="State separation"
          title={
            <>
              Accepted work,<BrM /> released<BrD /> value and<BrM /> professional<BrD /> payout<BrM />{" "}
              <span className={TEAL}>are different states.</span>
            </>
          }
          aside={
            <p className="text-[16px] leading-[24.8px] text-[#565d67]">
              A milestone can be funded and accepted without a release command. A release can
              be confirmed while payout is still processing.
            </p>
          }
        />

        <ol className="flex flex-col gap-5 pt-[44px] lg:flex-row lg:gap-0">
          {STATES.map((state, index) => (
            <li key={state.n} className="relative h-[212.3px] lg:h-[229.8px] lg:flex-1">
              <div className="absolute inset-x-2 top-0 h-[150px] overflow-hidden rounded-[20px] bg-[#d9d3c8]">
                <Image
                  src={state.src}
                  alt={state.alt}
                  fill
                  sizes="(min-width: 1024px) 240px, 356px"
                  className="object-cover"
                />
                <span
                  className={`${MONO} absolute left-[10px] top-[10px] grid size-[30px] place-items-center rounded-[15px] bg-white text-[11px] font-semibold leading-[17px] text-[#141a21]`}
                >
                  {state.n}
                </span>
              </div>

              {index < STATES.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute right-[-12px] top-[62px] hidden size-6 place-items-center rounded-full border border-[#d3ccbf] bg-white text-[#565d67] lg:grid"
                >
                  <ArrowRightSmallIcon />
                </span>
              ) : null}

              <h3 className="absolute inset-x-2 top-[159px] pb-[0.8px] text-[16px] font-semibold leading-[24.8px] text-[#141a21]">
                {state.title}
              </h3>
              <p className="absolute inset-x-2 top-[194.8px] text-[12.5px] leading-[17.5px] text-[#565d67]">
                {state.text}
              </p>
            </li>
          ))}
        </ol>

        <p className="flex flex-wrap items-center justify-center gap-x-[13.7px] gap-y-[7.1px] text-[14px] leading-[21.7px] text-[#2a313a]">
          <strong className="font-semibold">Funded</strong>
          <span aria-hidden>≠</span>
          <strong className="font-semibold">Accepted</strong>
          <span aria-hidden>≠</span>
          <strong className="font-semibold">Released</strong>
          <span aria-hidden>≠</span>
          <strong className="font-semibold">Paid out</strong>
          <span>— never one ambiguous “paid” badge.</span>
        </p>
      </div>
    </section>
  );
}
