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

export default function FeesBillingSupport() {
  const cards = [
    {
      tag: "Payment Support",
      title: "Don’t recognize a fee?",
      text: "Support receives safe billing and payment references — never your credentials.",
      link: "Payment Support",
      href: "/payment-protection/support",
      images: [{ src: "/images/fees-billing/support-colleagues-at-outdoor-table.webp", className: "" }],
    },
    {
      tag: "Records & Exports",
      title: "Need billing evidence?",
      text: "Material fee and billing events, exported where authorized.",
      link: "Records & Exports",
      href: "/records-and-exports",
      images: [
        { src: "/images/fees-billing/support-man-on-sofa-with-laptop-desktop.webp", className: "hidden lg:block" },
        { src: "/images/fees-billing/support-bright-empty-room-mobile.webp", className: "lg:hidden" },
      ],
    },
    {
      tag: "Audit & Reporting",
      title: "Reviewing across engagements?",
      text: "Cross-engagement oversight for authorized teams.",
      link: "Audit & Reporting",
      href: "/audit-and-reporting",
      images: [{ src: "/images/fees-billing/support-calm-workspace.webp", className: "" }],
    },
  ] as const;

  return (
    <section id="support" className="scroll-mt-[118px] px-5 pt-2 lg:px-12 lg:pt-[72px]">
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-16 lg:px-8">
        <div className="flex w-full flex-col gap-[19px] lg:w-[736.66px] lg:gap-5">
          <Eyebrow>Support &amp; evidence</Eyebrow>
          <h2 className={H2}>
            When the numbers
            <br />
            don’t make sense, <span className={TEAL}>keep</span>
            <br />
            <span className={TEAL}>the context attached.</span>
          </h2>
        </div>

        <ul className="flex flex-col gap-[14px] lg:flex-row">
          {cards.map((card) => (
            <li
              key={card.title}
              className="relative flex min-h-[360px] items-end overflow-hidden rounded-[22px] bg-[#d9d3c8] lg:min-w-px lg:flex-1"
            >
              {card.images.map((image) => (
                <Image
                  key={image.src}
                  src={image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 417px, 372px"
                  className={`object-cover ${image.className}`}
                />
              ))}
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
