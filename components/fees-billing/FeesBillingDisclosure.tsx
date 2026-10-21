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

const STAGES = [
  { n: "01", title: "Context", sub: "Engagement context" },
  { n: "02", title: "Resolve", sub: "Pricing / billing config" },
  { n: "03", title: "Preview", sub: "Fee / billing source" },
  { n: "04", title: "Commit", sub: "Payment flow" },
  { n: "05", title: "Record", sub: "Billing / payment source" },
  { n: "06", title: "Reconcile", sub: "Records / Audit" },
] as const;

const ACTIVE_STAGE = 2;

const NOTE_LABEL = `${MONO} text-[10.5px] uppercase leading-[15.75px] tracking-[1.05px]`;

export default function FeesBillingDisclosure() {
  return (
    <section
      id="disclosure"
      className="scroll-mt-[118px] border-y border-[#e2ddd3] bg-white pb-16 pt-20 lg:px-12 lg:pb-32 lg:pt-36"
    >
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-[14px] px-5 lg:px-8">
        <div className="flex w-full flex-col gap-[19px] lg:gap-5">
          <Eyebrow>How fee disclosure works</Eyebrow>
          <h2 className={`${H2} lg:max-w-[1243px]`}>
            Context → Resolve →<BrM />Preview → Commit →<BrM />Record → <span className={TEAL}>Reconcile.</span>
          </h2>
        </div>

        <ol className="flex flex-col gap-2 pt-[50px] lg:h-[204px] lg:flex-row">
          {STAGES.map((stage, index) => {
            const active = index === ACTIVE_STAGE;
            return (
              <li
                key={stage.n}
                aria-current={active ? "step" : undefined}
                className={`h-[120.61px] min-h-[120px] w-full rounded-[18px] border px-4 pt-4 lg:min-w-px lg:flex-1 ${
                  active
                    ? "border-[#141a21] bg-[#141a21]"
                    : "border-[#141a21]/[0.08] bg-white"
                }`}
              >
                <p
                  className={`text-[28px] font-semibold leading-[28px] tracking-[-1.12px] ${
                    active ? "text-[#9ed6cf]" : "text-[#0a6660]"
                  }`}
                >
                  {stage.n}
                </p>
                <p
                  className={`mt-[7px] text-[15.5px] font-semibold leading-[24px] ${
                    active ? "text-white" : "text-[#141a21]"
                  }`}
                >
                  {stage.title}
                </p>
                <p
                  className={`mt-[9px] text-[12px] leading-[18.6px] ${
                    active ? "text-[#b9c3cb]" : "text-[#565d67]"
                  }`}
                >
                  {stage.sub}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="isolate flex flex-col overflow-hidden rounded-[24px] border border-[#141a21]/[0.07] bg-white lg:grid lg:h-[242px] lg:grid-cols-12">
          <div className="relative z-[2] h-[240px] min-h-[240px] bg-[#d9d3c8] lg:col-span-4 lg:h-[240px]">
            <Image
              src="/images/fees-billing/disclosure-man-in-plaid-shirt-writing.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 420px, 0px"
              className="hidden object-cover opacity-95 lg:block"
            />
          </div>
          <div className="z-[1] flex flex-col gap-4 p-[26px] lg:col-[5/span_8] lg:grid lg:grid-cols-2 lg:grid-rows-[37.19px_66.25px] lg:gap-4 lg:px-[26px] lg:pb-[26px] lg:pt-[86.281px]">
            <h3 className="text-[24px] font-semibold leading-[37.2px] tracking-[-0.48px] text-[#141a21] lg:col-span-2">
              Preview
            </h3>
            <div className="flex flex-col gap-[2.875px] border-t border-[#d3ccbf] pb-1 pt-[9px]">
              <p className={`${NOTE_LABEL} pb-[0.75px] text-[#6b717a]`}>What you see</p>
              <p className={`${NOTE_LABEL} pb-[0.625px] text-[#6b717a]`}>
                Current amount/rate, currency and payer, labelled estimated/current/final.
              </p>
            </div>
            <div className="flex flex-col gap-[3px] border-t border-[#d3ccbf] pb-1 pt-[9px] lg:pb-[19.75px]">
              <p className={`${NOTE_LABEL} pb-[0.75px] text-[#8a5a12]`}>Guardrail</p>
              <p className={`${NOTE_LABEL} pb-[0.75px] text-[#8a5a12]`}>Labelled explicitly.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
