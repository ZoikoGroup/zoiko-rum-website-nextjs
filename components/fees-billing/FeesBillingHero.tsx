import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

const MONO = "font-[family-name:var(--font-geist-mono)]";

const TEAL = "text-[#0a6660]";

// Line breaks that only apply to one layout (Figma breaks headings differently
// in the 412px and 1440px frames).
const BrM = () => <br className="lg:hidden" />;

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

const ANATOMY = [
  { n: 1, title: "What is it?", sub: "Fee name & category" },
  { n: 2, title: "Who pays it?", sub: "Payer, per source" },
  { n: 3, title: "How much, in which currency?", sub: "Amount / rate · currency" },
  { n: 4, title: "When does it apply?", sub: "Lifecycle trigger" },
  { n: 5, title: "Where did it come from?", sub: "Source & version" },
] as const;

const FEE_ROWS = [
  { label: "Fee name & category", value: "Platform transaction fee" },
  { label: "Payer, per source", value: "[Buyer / professional / org]" },
  { label: "Amount / rate · currency", value: "[Value] [CUR] · Estimate" },
  { label: "Lifecycle trigger", value: "At release" },
  { label: "Source & version", value: "Pricing v[n] · [timestamp]" },
] as const;

// Soft elliptical edge under the fee-detail card, taken from the Figma export.
const CARD_EDGE = {
  backgroundImage:
    "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 440 12' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(39.661 0 0 1.4422 220 0)'><stop stop-color='rgba(255,255,255,0)' offset='0.48536'/><stop stop-color='rgba(255,255,255,1)' offset='0.52003'/></radialGradient></defs></svg>\")",
  backgroundSize: "100% 100%",
};

function AnatomyButton({
  item,
  selected = false,
  align,
}: {
  item: (typeof ANATOMY)[number];
  selected?: boolean;
  align: "end" | "start";
}) {
  return (
    <div
      className={`flex min-h-[44px] w-full items-center gap-3 rounded-[18px] border bg-white px-4 py-[14px] ${
        selected
          ? "border-[#0a6660] shadow-[0_0_0_2px_#0a6660,0_18px_36px_-28px_rgba(15,21,27,0.35)]"
          : "border-[#141a21]/[0.08] shadow-[0_18px_36px_-28px_rgba(15,21,27,0.35)]"
      } ${
        align === "end"
          ? "lg:w-auto lg:max-w-[330px] lg:flex-row-reverse"
          : "lg:w-[330px] lg:max-w-full"
      }`}
    >
      <span
        className={`${MONO} grid size-9 shrink-0 place-items-center rounded-[18px] text-[12px] font-semibold leading-[18.6px] ${
          selected ? "bg-[#0a6660] text-white" : "bg-[#e1eeeb] text-[#0a6660]"
        }`}
      >
        {item.n}
      </span>
      <span
        className={`flex flex-col gap-[3.5px] pb-[3.3px] lg:gap-[5.5px] lg:pb-[2.84px] ${
          align === "end" ? "lg:items-end lg:text-right" : ""
        }`}
      >
        <span className="text-[15px] font-[570] leading-[23.25px] text-[#141a21]">
          {item.title}
        </span>
        <span className="text-[12.5px] leading-[17.5px] text-[#565d67]">{item.sub}</span>
      </span>
    </div>
  );
}

export default function FeesBillingHero() {
  return (
    <section className="px-5 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-5 lg:px-8">
        {/* Breadcrumb (mobile only) */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[13px] leading-[20.15px] text-[#565d67] lg:hidden"
        >
          <Link href="/">Home</Link>
          <span aria-hidden>/</span>
          <Link href="/escrow-protection">Payment Protection</Link>
          <span aria-hidden>/</span>
          <span aria-current="page" className="text-[#141a21]">
            Fees &amp; Billing
          </span>
        </nav>

        <div className="mx-auto flex w-full max-w-[860px] flex-col items-center gap-[18px] pt-4 text-center">
          <div className="flex items-center gap-[10px]">
            <span className="block h-px w-[18px] shrink-0 bg-[#0a6660]" />
            <p
              className={`${MONO} text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660]`}
            >
              Payment protection · Fees &amp; billing
            </p>
          </div>

          <h1 className="text-[42px] font-semibold leading-[42px] tracking-[-1.68px] text-[#141a21] lg:text-[66px] lg:leading-[66px] lg:tracking-[-2.64px]">
            Understand<BrM /> the cost <span className={TEAL}>where</span>
            <br />
            <span className={TEAL}>
              it affects the<BrM /> engagement.
            </span>
          </h1>

          <p className="max-w-[739.9px] text-[18px] leading-[27.9px] text-[#565d67]">
            ZoikoRum connects applicable fee and billing information to the payment action,{" "}
            <br className="hidden lg:inline" />
            engagement context and authoritative commercial source — so users can see who pays,{" "}
            <br className="hidden lg:inline" />
            what is current, whether a value is estimated or final, and what was ultimately
            recorded.
          </p>

          <div className="flex w-full flex-col items-center gap-[10px] lg:w-auto lg:flex-row lg:flex-wrap lg:justify-center lg:gap-x-[18px] lg:gap-y-[10px]">
            <Link
              href="/pricing-plans"
              className="flex min-h-[46px] w-full items-center justify-center gap-[10px] rounded-[10px] bg-[#0a6660] px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-white lg:w-auto"
            >
              View Pricing
              <ArrowRightIcon />
            </Link>
            <Link
              href="/engagement-controls"
              className="flex min-h-[46px] w-full items-center justify-center rounded-[10px] border border-[#d3ccbf] bg-white px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-[#141a21] lg:hidden"
            >
              Manage an Existing Engagement
            </Link>
            <Link
              href="/enterprises"
              className="flex min-h-[46px] w-full items-center justify-center rounded-[10px] border border-[#d3ccbf] bg-white px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-[#141a21] lg:w-auto"
            >
              Enterprise Access
            </Link>
            <Link
              href="/payment-protection/support"
              className="flex min-h-[44px] items-center gap-2 text-[15px] font-[520] leading-[23.25px] text-[#141a21] lg:hidden"
            >
              Payment Support
              <ArrowRightIcon className="h-4 w-4 text-[#0a6660]" />
            </Link>
          </div>
        </div>

        {/* Fee anatomy */}
        <div className="relative flex w-full flex-col items-center gap-4 pb-6 pt-7 lg:flex-row lg:gap-7">
          <div className="pointer-events-none absolute left-[4.64%] top-[93px] hidden h-[210px] w-[170px] -translate-x-1/2 -translate-y-1/2 -rotate-6 overflow-hidden rounded-[24px] bg-[#d9d3c8] opacity-90 lg:block">
            <Image
              src="/images/fees-billing/hands-typing-on-laptop.webp"
              alt=""
              fill
              sizes="170px"
              className="object-cover"
            />
          </div>
          <div className="pointer-events-none absolute bottom-[94px] left-[94.97%] hidden h-[220px] w-[180px] -translate-x-1/2 translate-y-1/2 rotate-[5deg] overflow-hidden rounded-[24px] bg-[#d9d3c8] opacity-90 lg:block">
            <Image
              src="/images/fees-billing/person-at-laptop-in-loft.webp"
              alt=""
              fill
              sizes="180px"
              className="object-cover"
            />
          </div>

          <div className="relative flex w-full flex-col gap-[14px] lg:min-w-px lg:flex-1 lg:items-end">
            {ANATOMY.slice(0, 3).map((item, index) => (
              <AnatomyButton key={item.n} item={item} selected={index === 0} align="end" />
            ))}
          </div>

          <div className="relative flex w-full max-w-[460px] flex-col gap-[2px] rounded-b-[6px] rounded-t-[20px] bg-white pb-7 pt-[22px] shadow-[0px_60px_100px_-50px_rgba(15,21,27,0.5)] px-6 lg:w-[440px] lg:shrink-0">
            <div className="flex flex-col pb-[6px]">
              <div className="flex items-start justify-between gap-2 border-b-2 border-dashed border-[#d3ccbf] pb-3">
                <div className="flex flex-col gap-[5.39px] pb-[1.85px]">
                  <p className="text-[16px] font-semibold leading-[24.8px] text-[#141a21]">
                    Fee detail · Milestone 2 release
                  </p>
                  <p className="text-[12px] leading-[18.6px] text-[#565d67]">
                    Example engagement · synthetic
                  </p>
                </div>
                <MonoTag>Illustrative</MonoTag>
              </div>
            </div>

            {FEE_ROWS.map((row, index) => (
              <div
                key={row.label}
                className={`flex items-center gap-[10px] rounded-[10px] px-2 py-[10px] ${
                  index === 0 ? "bg-[#e1eeeb]" : ""
                }`}
              >
                <span
                  className={`${MONO} grid size-[22px] shrink-0 place-items-center rounded-[11px] text-[10px] leading-[15.5px] ${
                    index === 0 ? "bg-[#0a6660] text-white" : "bg-[#efece5] text-[#565d67]"
                  }`}
                >
                  {index + 1}
                </span>
                <span className="min-w-0 flex-1 pl-[2px] text-[13.5px] leading-[20.93px] text-[#141a21]">
                  {row.label}
                </span>
                <span
                  className={`${MONO} shrink-0 whitespace-nowrap text-[12.5px] leading-[19.38px] text-[#2a313a]`}
                >
                  {row.value}
                </span>
              </div>
            ))}

            <div className="flex flex-col pt-2">
              <div className="flex items-center justify-between gap-[10.46px] border-t-2 border-dashed border-[#d3ccbf] pt-3">
                <span className="text-[14px] leading-[21.7px] text-[#141a21]">
                  Applicable fee total
                </span>
                <span
                  className={`${MONO} text-[15px] font-bold leading-[23.25px] text-[#141a21]`}
                >
                  [Authoritative value]
                </span>
              </div>
            </div>

            <p className={`${MONO} pt-[6px] text-[10.5px] leading-[16.27px] text-[#565d67]`}>
              Estimate · source: Pricing configuration v[n] · calculated [timestamp]
            </p>

            <div
              aria-hidden
              className="absolute inset-x-0 bottom-[-11px] h-3"
              style={CARD_EDGE}
            />
          </div>

          <div className="relative flex w-full flex-col gap-[14px] lg:min-w-px lg:flex-1 lg:items-start">
            {ANATOMY.slice(3).map((item) => (
              <AnatomyButton key={item.n} item={item} align="start" />
            ))}
          </div>
        </div>

        {/* Mobile-only callout + footnote */}
        <div className="flex w-full max-w-[820px] items-start rounded-[18px] bg-[#0f151b] px-5 py-4 lg:hidden">
          <p className="text-[15px] leading-[23.25px] text-[#dce2e7]">
            <span className="font-semibold text-[#9ed6cf]">What is it?</span> — An authoritative,
            user-understandable label — linked to details where appropriate.
          </p>
        </div>
        <p className="mx-auto max-w-[760px] text-center text-[13px] leading-[19.5px] text-[#565d67] lg:hidden">
          Fees, provider charges, taxes/statutory amounts, billing documents and availability can
          vary by product, market, provider, currency and engagement configuration. The
          applicable Pricing/transaction flow and governing terms are authoritative.
        </p>
      </div>
    </section>
  );
}
