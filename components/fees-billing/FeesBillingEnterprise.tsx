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

const POINTS = [
  { title: "Private arrangements", text: "Enterprise pricing stays permissioned — never public." },
  { title: "Role-based access", text: "Finance, procurement and viewers see only their scope." },
  { title: "Versioned configuration", text: "Every fee result carries its pricing version." },
  { title: "Authorized exports", text: "Billing evidence via Records & Exports where permitted." },
] as const;

// Present in the 412px Figma frame only — the 1440px frame has no equivalent
// section, so this is hidden from lg up.
export default function FeesBillingEnterprise() {
  return (
    <section
      id="enterprise"
      className="relative scroll-mt-[118px] overflow-hidden bg-[#0f151b] pb-16 pt-[72px] lg:hidden"
    >
      <div className="absolute inset-x-0 bottom-0 top-2 bg-[#d9d3c8]">
        <div className="absolute inset-0 opacity-[0.28]">
          <Image
            src="/images/fees-billing/enterprise-office-bg-mobile.webp"
            alt=""
            fill
            sizes="(max-width: 1023px) 100vw, 0px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1344px] flex-col gap-16 px-5">
        <div className="flex flex-col items-start gap-5">
          <div className="flex w-full flex-col gap-[18.87px]">
            <Eyebrow tone="monte">Enterprise</Eyebrow>
            <h2 className="text-[34px] font-semibold leading-[35.36px] tracking-[-1.19px] text-white">
              Commercial clarity
              <br />
              with scope, <span className="text-[#9ed6cf]">version</span>
              <br />
              <span className="text-[#9ed6cf]">and evidence.</span>
            </h2>
          </div>
          <Link
            href="/enterprises"
            className="flex min-h-[46px] items-center justify-center rounded-[10px] bg-white px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-[#141a21]"
          >
            Enterprise Access
          </Link>
        </div>

        <ul className="flex flex-col gap-3">
          {POINTS.map((point) => (
            <li
              key={point.title}
              className="flex flex-col gap-[6px] rounded-[18px] border border-[#141a21]/[0.07] bg-[#161f27]/80 px-[18px] pb-[18px] pt-[17px]"
            >
              <h3 className="pb-[0.7px] text-[16px] font-semibold leading-[24.8px] text-white">
                {point.title}
              </h3>
              <p className="text-[14px] leading-[21px] text-[#a7b0b8]">{point.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
