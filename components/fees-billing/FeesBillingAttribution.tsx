import type { ReactNode } from "react";
import Image from "next/image";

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

const CARDS = [
  { title: "ZoikoRum fee", text: "Disclosed marketplace, transaction or service fee." },
  { title: "Provider charge", text: "From the payment provider, where attributable." },
  { title: "Tax / statutory", text: "Approved source result only — no tax advice." },
] as const;

export default function FeesBillingAttribution() {
  return (
    <section id="attribution" className="scroll-mt-[118px] px-5 pt-2 lg:px-12 lg:pt-[72px]">
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-6 lg:px-8">
        <div className="flex flex-col lg:col-span-7">
          <Eyebrow>Provider vs platform charges</Eyebrow>

          <h2 className={`${H2_LOOSE} mt-4`}>
            Clear attribution
            <br className="lg:hidden" /> <span className={TEAL}>matters.</span>
          </h2>

          <p className="mt-4 max-w-[636.48px] text-[16px] leading-[24.8px] text-[#565d67] lg:whitespace-nowrap">
            When the source can identify who charges what, platform fees are distinguished from
            <BrD /> payment-provider or other approved charges. When a reliable breakdown isn’t
            <BrD /> available, the authoritative aggregate label is used instead.
          </p>

          <div
            role="img"
            aria-label="Illustrative attribution: platform fee, provider charge, tax or statutory amount — proportions not to scale"
            className="mt-4 grid h-16 grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,2fr)] overflow-hidden rounded-2xl border border-[#e2ddd3] lg:mt-[17px]"
          >
            <div className="flex items-center bg-[#e1eeeb] px-[14px] text-[13px] font-semibold leading-[20.15px] text-[#0d3f3b]">
              Platform fee
            </div>
            <div className="flex items-center border-l-2 border-white bg-[#f4ead7] px-[14px] text-[13px] font-semibold leading-[20.15px] text-[#4a3509]">
              Provider charge
            </div>
            <div className="flex items-center border-l-2 border-white bg-[#efece5] px-[14px] text-[13px] font-semibold leading-[20.15px] text-[#2a313a]">
              Tax / statutory
            </div>
          </div>

          <ul className="mt-4 flex flex-col gap-[10px] lg:flex-row">
            {CARDS.map((card) => (
              <li
                key={card.title}
                className="flex flex-col gap-px rounded-[14px] border border-[#e2ddd3] bg-white p-[14px] lg:min-w-px lg:flex-1"
              >
                <p className="text-[14.5px] font-semibold leading-[21px] text-[#141a21]">
                  {card.title}
                </p>
                <p className="pb-[0.56px] text-[13.5px] leading-[19.58px] text-[#141a21]">
                  {card.text}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-[482.66px] text-[13px] leading-[19.5px] text-[#565d67] lg:mt-[17.7px]">
            Illustrative only — segment widths are not proportional to any real fee.
          </p>
        </div>

        <div className="relative h-[340px] min-h-[340px] overflow-hidden rounded-[26px] bg-[#d9d3c8] lg:col-[9/span_4]">
          <Image
            src="/images/fees-billing/attribution-man-in-red-tee-by-window-desktop.webp"
            alt="Billing documents on a desk"
            fill
            sizes="(min-width: 1024px) 411px, 0px"
            className="hidden object-cover lg:block"
          />
          <Image
            src="/images/fees-billing/attribution-top-view-desk-mobile.webp"
            alt="Billing documents on a desk"
            fill
            sizes="(max-width: 1023px) 372px, 0px"
            className="object-cover lg:hidden"
          />
        </div>
      </div>
    </section>
  );
}
