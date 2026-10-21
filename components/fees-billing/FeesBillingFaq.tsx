import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

const MONO = "font-[family-name:var(--font-geist-mono)]";

// Same heading with the slightly looser tracking Figma uses on the
// "For professionals" and "Questions" sections.
const H2_LOOSE =
  "text-[34px] leading-[35.36px] tracking-[-1.088px] lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.728px] font-semibold text-[#141a21]";

const TEAL = "text-[#0a6660]";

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

function PlusIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" className={`shrink-0 ${className}`}>
      <path
        d="M8 3.33333V8M8 8V12.6667M8 8H3.33333M8 8H12.6667"
        stroke="currentColor"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// The Figma frames only show the questions (all collapsed). Answers are
// composed strictly from copy that already appears elsewhere on this page.
const FAQS = [
  {
    q: "What does Fees & Billing cover?",
    a: "The source-backed fee and billing effect of a specific funding, release, payout, refund, invoice or other supported event — contextual previews, recorded charges and billing documents.",
  },
  {
    q: "Where do I see ZoikoRum pricing?",
    a: "Pricing explains the commercial model — buyer, professional and enterprise plans — from the authoritative public source. Use View Pricing to see the current public commercial model.",
  },
  {
    q: "What fees does ZoikoRum charge?",
    a: "Fees can vary by product, market, provider, currency and engagement configuration. The current amount for a specific event comes from the applicable Pricing, transaction or billing source — never a stale rate card.",
  },
  {
    q: "Who pays a fee?",
    a: "The payer is shown per source configuration — buyer, professional or organization — together with the amount or rate, currency and lifecycle trigger.",
  },
  {
    q: "Is the fee I see final?",
    a: "Not necessarily. A current preview is labelled estimated, current or final, and can still change before final calculation or recording. A preview is never a final recorded charge.",
  },
  {
    q: "Are fees refundable?",
    a: "A refund doesn’t automatically reverse fees. A fee reversal is a separate state, recorded only if the source confirms it, and Fees & Billing does not guarantee fee refundability.",
  },
  {
    q: "Does an invoice or receipt mean the payment settled?",
    a: "No. A billing document isn’t payment settlement, and a record from the billing source does not mean the professional payout has settled.",
  },
  {
    q: "Are taxes included?",
    a: "Tax and statutory treatment can vary by jurisdiction and context. Approved source results are shown with the relevant qualifier, and the platform never infers your broader tax position or fabricates rates. Fees & Billing does not provide tax advice.",
  },
  {
    q: "Why did a fee change before I confirmed?",
    a: "When the context changes — for example a payment method change — the old preview is invalidated and a changed, review-required state is shown before you commit.",
  },
  {
    q: "Can a professional see buyer billing details?",
    a: "No. Professionals see only the fee and billing information permitted for their engagement. Buyer payment credentials and private enterprise commercial terms stay protected.",
  },
  {
    q: "What if I do not recognize a fee or billing record?",
    a: "Contact Payment Support. Support receives safe billing and payment references — never your credentials.",
  },
  {
    q: "Can I export billing evidence?",
    a: "Material fee and billing events can be exported through Records & Exports where authorized.",
  },
] as const;

export default function FeesBillingFaq() {
  return (
    <section
      id="faq"
      className="scroll-mt-[118px] border-t border-[#e2ddd3] bg-white pb-16 pt-[72px] lg:px-12 lg:pb-32 lg:pt-[200px]"
    >
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-6 px-5 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6 lg:px-8">
        <div className="flex flex-col gap-[18px] lg:sticky lg:top-28 lg:col-span-4">
          <div className="flex flex-col gap-[15px] lg:gap-[18px]">
            <Eyebrow>Questions</Eyebrow>
            <h2 className={H2_LOOSE}>
              Fees &amp; billing,<BrD /> <span className={TEAL}>answered.</span>
            </h2>
          </div>

          <div className="relative h-[300px] overflow-hidden rounded-[24px] bg-[#d9d3c8] lg:hidden">
            <Image
              src="/images/fees-billing/faq-woman-portrait-mobile.webp"
              alt="A professional reading about fees"
              fill
              sizes="(max-width: 1023px) 372px, 0px"
              className="object-cover"
            />
          </div>

          <Link
            href="/pricing-plans"
            className="flex min-h-[44px] w-full items-center gap-2 text-[15px] font-[520] leading-[23.25px] text-[#141a21]"
          >
            View Pricing
            <ArrowRightIcon className="h-4 w-4 text-[#0a6660]" />
          </Link>
        </div>

        <div className="border-t border-[#d3ccbf] lg:col-[6/span_7]">
          {FAQS.map((item) => (
            <details key={item.q} className="group border-b border-[#e2ddd3]">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-[16.5px] font-semibold leading-[25.58px] tracking-[-0.165px] text-[#141a21] marker:hidden lg:py-4 lg:text-[18px] lg:leading-[27.9px] lg:tracking-[-0.18px] [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-2xl border border-[#d3ccbf] text-[#141a21]">
                  <PlusIcon className="h-4 w-4 transition-transform duration-200 group-open:rotate-45" />
                </span>
              </summary>
              <p className="max-w-[620px] pb-5 pr-12 text-[15px] leading-[23.25px] text-[#565d67]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
