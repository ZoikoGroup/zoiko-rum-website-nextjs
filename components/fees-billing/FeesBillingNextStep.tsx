import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

const MONO = "font-[family-name:var(--font-geist-mono)]";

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

const LINKS = [
  { eyebrow: "Commercial model", label: "View Pricing →", href: "/pricing-plans" },
  { eyebrow: "Start", label: "Post a Requirement →", href: "/post-a-requirement" },
  { eyebrow: "Organizations", label: "Enterprise Access →", href: "/enterprises" },
] as const;

export default function FeesBillingNextStep() {
  return (
    <section id="next-step" className="flex flex-col gap-6 px-5 pt-2 lg:px-12 lg:pt-[72px]">
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-6 lg:px-8">
        <div className="relative flex min-h-[520px] items-end overflow-hidden rounded-[32px] bg-[#d9d3c8]">
          <Image
            src="/images/fees-billing/next-step-team-in-open-office.webp"
            alt="A team planning an engagement"
            fill
            sizes="(min-width: 1024px) 1280px, 372px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,21,27,0.88)_0%,rgba(15,21,27,0.55)_55%,rgba(15,21,27,0.2)_100%)]" />

          <div className="relative flex w-full max-w-[720px] flex-col gap-[18px] p-[26px] lg:min-w-[720px] lg:p-14">
            <Eyebrow tone="mint">Next step</Eyebrow>
            <h2 className="text-[34px] font-semibold leading-[35.36px] tracking-[-1.088px] text-white lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.728px]">
              Clearer costs before
              <br />
              commitment, <span className="text-[#9ed6cf]">clearer</span>
              <br />
              <span className="text-[#9ed6cf]">records after it.</span>
            </h2>
            <div className="flex flex-col gap-[10px] lg:flex-row lg:justify-center">
              {LINKS.map((link) => (
                <Link
                  key={link.eyebrow}
                  href={link.href}
                  className="flex flex-col gap-[3px] rounded-[14px] border border-white/25 bg-[#0f151b]/50 p-[14px] backdrop-blur-[3px] lg:min-w-px lg:flex-1"
                >
                  <span
                    className={`${MONO} text-[10.5px] uppercase leading-[16.27px] tracking-[1.05px] text-[#9ed6cf]`}
                  >
                    {link.eyebrow}
                  </span>
                  <span className="text-[15.5px] font-semibold leading-[24px] text-white">
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[5.095px] rounded-[18px] border border-[#e2ddd3] bg-white px-5 pb-[18.685px] pt-[18px]">
          <p
            className={`${MONO} text-[10.5px] font-medium uppercase leading-[16.8px] tracking-[1.26px] text-[#6b717a]`}
          >
            Boundary
          </p>
          <p className="text-[13.5px] leading-[21.6px] text-[#2a313a]">
            ZoikoRum provides marketplace and engagement infrastructure. Pricing, marketplace or
            transaction fees, subscriptions, enterprise fees, provider charges,
            taxes/statutory amounts, billing documents, adjustments and availability can vary by
            product, market, provider, currency and engagement configuration. Current amounts
            and outcomes must come from the applicable Pricing, transaction, billing or payment
            source. Fees &amp; Billing does not provide tax advice, guarantee fee refundability
            or make a billing document equivalent to payment settlement.
          </p>
        </div>
      </div>
    </section>
  );
}
