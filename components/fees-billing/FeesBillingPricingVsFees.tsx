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

export default function FeesBillingPricingVsFees() {
  return (
    <section id="pricing" className="scroll-mt-[118px] px-5 pt-2 lg:px-12 lg:pt-[72px]">
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-16 lg:px-8">
        <div className="flex w-full flex-col gap-[19px] lg:w-[736.66px] lg:gap-5">
          <Eyebrow>Pricing vs Fees &amp; Billing</Eyebrow>
          <h2 className={H2}>
            Pricing explains<BrM /> the model.<BrD /> <span className={TEAL}>Fees<BrM /> &amp; Billing explains</span>
            <br />
            <span className={TEAL}>the cost in context.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
          {/* Light article */}
          <article className="isolate flex flex-col overflow-hidden rounded-[28px] border border-[#141a21]/[0.07] bg-white lg:min-w-px lg:flex-1">
            <div className="relative z-[2] h-[220px] w-full shrink-0 overflow-hidden bg-[#d9d3c8]">
              <Image
                src="/images/fees-billing/pricing-person-at-table-with-teal-chairs.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 632px, 372px"
                className="object-cover lg:object-[50%_25.4%]"
              />
            </div>
            <div className="z-[1] flex flex-col gap-[10px] p-6">
              <p
                className={`${MONO} text-[10.5px] uppercase leading-[16.27px] tracking-[1.26px] text-[#0a6660]`}
              >
                Platform Pricing
              </p>
              <h3 className="text-[22px] font-semibold leading-[34.1px] tracking-[-0.33px] text-[#141a21]">
                The commercial model
              </h3>
              <p className="text-[15px] leading-[23.25px] text-[#2a313a]">
                Where buyers, professionals and enterprise teams understand the current public
                commercial model.
              </p>
              <ul className="flex flex-col gap-[6px] pt-1">
                {["Buyer, professional and enterprise plans", "The authoritative public source"].map(
                  (item) => (
                    <li key={item} className="flex items-start gap-3 text-[14px] leading-[21.7px] text-[#141a21]">
                      <span className="flex h-[18px] w-4 shrink-0 items-start pt-[2px] text-[#0a6660]">
                        <CheckIcon />
                      </span>
                      {item}
                    </li>
                  )
                )}
              </ul>
              <div className="flex min-h-[54px] flex-col items-start pt-2">
                <Link
                  href="/pricing-plans"
                  className="flex min-h-[46px] items-center justify-center rounded-[10px] bg-[#141a21] px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-white"
                >
                  View Pricing
                </Link>
              </div>
            </div>
          </article>

          {/* Dark article */}
          <article className="isolate flex flex-col overflow-hidden rounded-[28px] border border-[#0f151b] bg-[#0f151b] lg:min-w-px lg:flex-1 lg:pb-16">
            <div className="relative z-[2] h-[220px] w-full shrink-0 overflow-hidden bg-[#d9d3c8]">
              <Image
                src="/images/fees-billing/pricing-man-in-striped-shirt-top-view.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 632px, 0px"
                className="hidden object-cover lg:block lg:object-[50%_38.2%]"
              />
              <Image
                src="/images/fees-billing/laptop-on-wooden-table.webp"
                alt=""
                fill
                sizes="(max-width: 1023px) 372px, 0px"
                className="object-cover lg:hidden"
              />
            </div>
            <div className="z-[1] flex flex-col gap-[10px] p-6">
              <p
                className={`${MONO} text-[10.5px] uppercase leading-[16.27px] tracking-[1.26px] text-[#9ed6cf]`}
              >
                Fees &amp; Billing
              </p>
              <h3 className="text-[22px] font-semibold leading-[34.1px] tracking-[-0.33px] text-white">
                The cost in context
              </h3>
              <p className="text-[15px] leading-[23.25px] text-[#dce2e7]">
                The source-backed fee and billing effect of a specific funding, release, payout,
                refund, invoice or other supported event — never a stale rate card.
              </p>
              <ul className="flex flex-col gap-[6px] pt-1">
                {["Contextual previews, estimated or final", "Recorded charges and billing documents"].map(
                  (item) => (
                    <li key={item} className="flex items-start gap-3 text-[14px] leading-[21.7px] text-[#dce2e7]">
                      <span className="flex h-[18px] w-4 shrink-0 items-start pt-[2px] text-[#0a6660]">
                        <CheckIcon />
                      </span>
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
