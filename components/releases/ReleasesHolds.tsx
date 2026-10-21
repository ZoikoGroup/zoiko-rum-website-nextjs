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

const CARDS = [
  {
    tag: "On hold · Dispute open",
    title: "Dispute or hold",
    text: "Release is blocked or delayed; the source-backed state and owner are shown.",
    link: "Dispute Resolution",
    href: "/dispute-resolution",
    src: "/images/releases/state-approval-person-at-table-with-teal-chairs.webp",
    alt: "A review of a disputed milestone",
  },
  {
    tag: "Refund / cancellation",
    title: "Change or cancellation",
    text: "Refund, cancellation or adjustment depends on terms and current state — no universal reversibility.",
    link: "Refund & Cancellation",
    href: "/refund-cancellation",
    src: "/images/releases/holds-laptop-on-wooden-table.webp",
    alt: "A refund status on a laptop",
  },
  {
    tag: "Unknown / reconciling",
    title: "Source unavailable",
    text: "No positive claim while the source is unavailable or inconsistent.",
    link: "Payment Support",
    href: "/payment-protection/support",
    src: "/images/releases/holds-calm-workspace.webp",
    alt: "A calm workspace",
  },
] as const;

export default function ReleasesHolds() {
  return (
    <section
      id="holds"
      className="scroll-mt-[118px] py-16 lg:px-12 lg:pb-[103.1px] lg:pt-[86px]"
    >
      <div className={`${CONTAINER} flex flex-col gap-16`}>
        <SectionHead
          eyebrow="Holds, disputes & refunds"
          title={
            <>
              When progression<BrM /> changes,<BrD />{" "}
              <span className={TEAL}>
                the blocker<BrM /> stays explainable.
              </span>
            </>
          }
          aside={
            <p className="text-[16px] leading-[24.8px] text-[#565d67]">
              No fault assigned, no hold cleared, no refund promised before the authoritative
              process resolves.
            </p>
          }
        />

        <ul className="flex flex-col gap-[14px] lg:flex-row">
          {CARDS.map((card) => (
            <li
              key={card.title}
              className="relative flex min-h-[360px] items-end overflow-hidden rounded-[22px] bg-[#d9d3c8] lg:flex-1"
            >
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="(min-width: 1024px) 417px, 372px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(15,21,27,0.92)_0%,rgba(15,21,27,0.2)_70%)]" />
              <div className="relative flex w-full flex-col p-[18px]">
                <p
                  className={`${MONO} text-[10px] uppercase leading-[15.5px] tracking-[1px] text-[#9ed6cf]`}
                >
                  {card.tag}
                </p>
                <h3 className="mt-5 text-[16px] font-semibold leading-[20.8px] text-white">
                  {card.title}
                </h3>
                <p className="mt-[5px] text-[13px] leading-[18.85px] text-white/[0.85]">
                  {card.text}
                </p>
                <Link
                  href={card.href}
                  className="mt-[6px] flex h-9 items-center gap-[3px] text-[13px] font-[540] leading-[20.15px] text-white"
                >
                  {card.link}
                  <ArrowRightIcon />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
