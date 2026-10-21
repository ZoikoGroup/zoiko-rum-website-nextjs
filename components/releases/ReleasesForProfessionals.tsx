import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

const MONO = "font-[family-name:var(--font-geist-mono)]";

// Same heading with the slightly looser tracking Figma uses on the
// "For professionals" and "Questions" sections.
const H2_LOOSE =
  "text-[34px] leading-[35.36px] tracking-[-1.088px] lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.728px] font-semibold text-[#141a21]";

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

type PillTone = "green" | "amber" | "neutral";

type PillSize = "sm" | "md" | "lg";

const PILL_TONES: Record<PillTone, string> = {
  green: "border-[#b9d7d2] bg-[#e1eeeb] text-[#0a6660]",
  amber: "border-[#e7d5b3] bg-[#f4ead7] text-[#8a5a12]",
  neutral: "border-[#e2ddd3] text-[#565d67]",
};

const PILL_SIZES: Record<PillSize, string> = {
  sm: "px-2 pb-[2.05px] pt-px text-[11px] leading-[17px]",
  md: "pb-[3px] pl-[6px] pr-[9px] pt-[3px] text-[12px] leading-[18.6px]",
  lg: "pb-[3px] pl-[6px] pr-[9px] pt-[3px] text-[14px] leading-[21px]",
};

function StatusPill({
  tone,
  size = "md",
  className = "",
  children,
}: {
  tone: PillTone;
  size?: PillSize;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border font-semibold ${PILL_TONES[tone]} ${PILL_SIZES[size]} ${className}`}
    >
      {children}
    </span>
  );
}

// Frosted white panel that sits over photography.
const GLASS =
  "backdrop-blur-[9px] bg-white/[0.93] border border-white/70 shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.4)]";

// Full-width white / beige section shells.
const WHITE_SECTION =
  "border-y border-[#e2ddd3] bg-white py-16 lg:px-12 lg:py-32";

const CONTAINER = "mx-auto w-full max-w-[1344px] px-5 lg:px-8";

type IconProps = { className?: string };

function CheckMediumIcon({ className = "h-[13px] w-[13px]" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 13 13" fill="none" className={`shrink-0 ${className}`}>
      <path
        d="M2.70833 6.77083L5.14583 9.20833L10.2917 4.0625"
        stroke="currentColor"
        strokeWidth="1.19167"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const VIEW_ROWS = [
  {
    name: "M1 release",
    note: "Source-confirmed [timestamp]",
    status: (
      <StatusPill tone="green" className="gap-[6px]">
        <CheckMediumIcon />
        Released
      </StatusPill>
    ),
  },
  {
    name: "M1 payout",
    note: "Settlement not yet complete",
    status: <StatusPill tone="amber">Processing</StatusPill>,
  },
  {
    name: "M2 release",
    note: "Buyer-side · no private controls shown",
    status: <StatusPill tone="neutral">Approval required</StatusPill>,
  },
] as const;

const CARD_LABEL = `${MONO} text-[10.5px] font-medium uppercase leading-[15.75px] tracking-[1.26px]`;

function ReleaseView({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-[10px] rounded-[22px] p-5 ${GLASS} ${className}`}>
      <p
        className={`${MONO} text-[10.5px] uppercase leading-[16.27px] tracking-[1.05px] text-[#6b717a]`}
      >
        Your release view · example
      </p>
      {VIEW_ROWS.map((row, index) => (
        <div
          key={row.name}
          className={`grid grid-cols-[minmax(0,1fr)_auto] grid-rows-[26.59px_16.27px] items-center gap-x-[10px] gap-y-1 py-[9px] ${
            index < VIEW_ROWS.length - 1 ? "border-b border-dashed border-[#e2ddd3]" : ""
          }`}
        >
          <p className="text-[13.5px] font-semibold leading-[20.93px] text-[#141a21]">{row.name}</p>
          {row.status}
          <p
            className={`${MONO} col-span-2 text-[10.5px] leading-[16.27px] text-[#565d67] whitespace-nowrap`}
          >
            {row.note}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function ReleasesForProfessionals() {
  return (
    <section id="professionals" className={`scroll-mt-[118px] ${WHITE_SECTION}`}>
      <div className={`${CONTAINER} flex flex-col gap-6 lg:grid lg:h-[560px] lg:grid-cols-12 lg:items-center lg:gap-x-6`}>
        {/* Photo + release view */}
        <div className="flex flex-col gap-3 lg:relative lg:col-[1/span_6] lg:block lg:h-[560px]">
          <div className="relative h-[280px] overflow-hidden rounded-[32px] bg-[#d9d3c8] lg:absolute lg:inset-y-0 lg:left-0 lg:right-[18%] lg:h-auto">
            <Image
              src="/images/releases/professionals-man-at-desk-desktop.webp"
              alt="A professional checking release and payout status"
              fill
              sizes="(min-width: 1024px) 515px, 0px"
              className="hidden object-cover lg:block"
            />
            <Image
              src="/images/releases/state-payout-smiling-man-in-teal-jersey.webp"
              alt="A professional checking release and payout status"
              fill
              sizes="(max-width: 1023px) 100vw, 0px"
              className="object-cover lg:hidden"
            />
          </div>
          <ReleaseView className="w-[342.23px] max-w-full lg:absolute lg:right-0 lg:top-[41.14%] lg:w-[340px]" />
        </div>

        {/* Copy */}
        <div className="flex flex-col gap-[18px] lg:col-[8/span_5]">
          <div className="flex flex-col gap-[15px] lg:gap-4">
            <Eyebrow>For professionals</Eyebrow>
            <h2 className={H2_LOOSE}>
              Know when value<br />is released — <span className={TEAL}>and</span>
              <br />
              <span className={TEAL}>when payout is<br />still processing.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:gap-[11.99px]">
            <div className="flex flex-col gap-[7.375px] rounded-[18px] border border-[#b9d7d2] bg-[#e1eeeb] px-[18px] pb-[18.125px] pt-[17px] lg:flex-1">
              <p className={`${CARD_LABEL} pb-[0.75px] text-[#0d3f3b]`}>You see</p>
              <p className="text-[14.5px] leading-[21.75px] text-[#0d3f3b]">
                Release and payout stages relevant to your engagement, each with source and time.
              </p>
            </div>
            <div className="flex flex-col gap-[7.5px] rounded-[18px] border border-[#e2ddd3] bg-white px-[18px] pb-[18.25px] pt-[17px] lg:flex-1 lg:pb-[39.875px]">
              <p className={`${CARD_LABEL} pb-[0.75px] text-[#141a21]`}>You never see</p>
              <p className="text-[14.5px] leading-[21.75px] text-[#141a21]">
                Buyer credentials or private financial controls.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-[10px] lg:h-[46px] lg:flex-row lg:flex-wrap">
            <Link
              href="/become-a-professional"
              className="flex h-[46px] items-center justify-center rounded-[10px] bg-[#141a21] px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-white"
            >
              Become a Professional
            </Link>
            <Link
              href="/payment-protection/support"
              className="flex h-[46px] items-center justify-center rounded-[10px] border border-[#d3ccbf] bg-white px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-[#141a21]"
            >
              Payment Support
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
