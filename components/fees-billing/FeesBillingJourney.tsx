import type { ReactNode } from "react";
import Image from "next/image";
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

const STEPS = [
  {
    tag: "Funding",
    title: "Fee at funding",
    text: "Shown before you commit, where applicable.",
    link: "Milestone Funding",
    href: "/milestones",
    src: "/images/fees-billing/person-at-laptop-in-loft.webp",
  },
  {
    tag: "Release",
    title: "Fee at release",
    text: "Part of the release review packet.",
    link: "Releases",
    href: "/releases",
    src: "/images/fees-billing/hands-typing-on-laptop.webp",
  },
  {
    tag: "Payout",
    title: "Payout fee",
    text: "Professional-side effect, where applicable.",
    link: "Payments & Payouts",
    href: "/payments-payouts",
    src: "/images/fees-billing/payout-smiling-man-in-teal-jersey.webp",
  },
  {
    tag: "Refund",
    title: "Refunds & fees",
    text: "A refund doesn’t automatically reverse fees.",
    link: "Refunds",
    href: "/refund-cancellation",
    src: "/images/fees-billing/laptop-on-wooden-table.webp",
  },
  {
    tag: "Invoice",
    title: "Billing documents",
    text: "A document isn’t payment settlement.",
    link: "Records & Exports",
    href: "/records-and-exports",
    src: "/images/fees-billing/journey-modern-house-at-dusk.webp",
  },
] as const;

export default function FeesBillingJourney() {
  return (
    <section
      id="journey"
      className="scroll-mt-[118px] border-y border-[#e2ddd3] bg-white pb-16 pt-[72px] lg:px-12 lg:pb-32 lg:pt-[200px]"
    >
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-16 px-5 lg:px-8">
        <div className="flex w-full flex-col gap-[19px] lg:w-[736.66px] lg:gap-5">
          <Eyebrow>Fees across the payment journey</Eyebrow>
          <h2 className={H2}>
            Where a fee can apply
            <br />— <span className={TEAL}>and who owns it.</span>
          </h2>
        </div>

        <ul className="flex flex-col gap-3 lg:flex-row">
          {STEPS.map((step) => (
            <li
              key={step.tag}
              className="relative flex min-h-[320px] items-end overflow-hidden rounded-[22px] bg-[#d9d3c8] lg:min-w-px lg:flex-1"
            >
              <Image
                src={step.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 246px, 372px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(15,21,27,0.92)_0%,rgba(15,21,27,0.2)_70%)]" />
              <div className="relative flex w-full flex-col p-[18px]">
                <p
                  className={`${MONO} text-[10px] uppercase leading-[15.5px] tracking-[1px] text-[#9ed6cf]`}
                >
                  {step.tag}
                </p>
                <h3 className="mt-[6px] text-[17px] font-semibold leading-[26.35px] text-white">
                  {step.title}
                </h3>
                <p className="mt-[4.9px] text-[13px] leading-[18.85px] text-white/[0.85]">
                  {step.text}
                </p>
                <Link
                  href={step.href}
                  className="mt-[7px] flex h-[34px] items-center gap-[3px] text-[13px] font-[540] leading-[20.15px] text-white"
                >
                  {step.link}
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
