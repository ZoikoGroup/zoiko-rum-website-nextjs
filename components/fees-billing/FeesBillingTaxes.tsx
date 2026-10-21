import type { ReactNode } from "react";
import Image from "next/image";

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

const POINTS = [
  "Tax and statutory treatment can vary by jurisdiction and context.",
  "Approved source results are shown with the relevant qualifier.",
  "The platform never infers your broader tax position or fabricates rates.",
] as const;

export default function FeesBillingTaxes() {
  return (
    <section id="taxes" className="scroll-mt-[118px] px-5 pt-2 lg:px-12 lg:pt-[72px]">
      <div className="mx-auto w-full max-w-[1344px] lg:px-8">
        <div className="relative flex min-h-[440px] flex-col gap-6 overflow-hidden rounded-[32px] bg-[#d9d3c8] px-7 pb-[36.83px] pt-7 lg:grid lg:h-[440px] lg:grid-cols-12 lg:grid-rows-[352px] lg:gap-x-6 lg:p-11">
          <Image
            src="/images/fees-billing/taxes-man-on-phone-with-laptop-in-cafe-desktop.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 1280px, 0px"
            className="hidden object-cover lg:block lg:object-[50%_72.2%]"
          />
          <Image
            src="/images/fees-billing/taxes-modern-office-interior-mobile.webp"
            alt=""
            fill
            sizes="(max-width: 1023px) 372px, 0px"
            className="object-cover lg:hidden"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,21,27,0.9)_0%,rgba(15,21,27,0.55)_60%,rgba(15,21,27,0.3)_100%)]" />

          <div className="relative flex flex-col gap-[12.86px] lg:col-span-5 lg:gap-[14.01px] lg:self-end">
            <Eyebrow tone="mint">Taxes &amp; statutory amounts</Eyebrow>
            <h2 className="text-[34px] font-semibold leading-[35.36px] tracking-[-1.088px] text-white lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.728px]">
              Authoritative
              <br />
              amounts —
              <br />
              <span className="text-[#9ed6cf]">never tax advice.</span>
            </h2>
          </div>

          <ul className="relative flex flex-col gap-2 lg:col-[7/span_6] lg:self-end">
            {POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-4 rounded-[14px] border border-white/[0.18] bg-[#0f151b]/[0.45] px-[14px] py-[10px] backdrop-blur-[3px]"
              >
                <span className="flex h-[18px] w-4 shrink-0 items-start pt-[2px] text-[#9ed6cf]">
                  <CheckIcon />
                </span>
                <span className="min-w-px flex-1 text-[14.5px] leading-[21.75px] text-white/90">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
