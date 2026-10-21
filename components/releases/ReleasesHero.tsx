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

function CheckSmallIcon({ className = "h-[11px] w-[11px]" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 11 11" fill="none" className={`shrink-0 ${className}`}>
      <path
        d="M2.29167 5.72917L4.35417 7.79167L8.70833 3.4375"
        stroke="currentColor"
        strokeWidth="0.916667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CHIPS = [
  "Source-confirmed state",
  "Explicit authority",
  "Version-aware review",
  "Duplicate-safe submission",
] as const;

export default function ReleasesHero() {
  return (
    <section className="px-3 pt-3">
      <div className="relative flex flex-col overflow-hidden rounded-[24px] bg-[#0f151b] pb-14 pt-7 lg:block lg:rounded-[40px] lg:px-9 lg:pb-0 lg:pt-5 lg:h-[773px]">
        {/* Background photo + dark gradient */}
        <div className="absolute inset-0 overflow-hidden bg-[#d9d3c8]">
          <div className="absolute inset-0 opacity-[0.28]">
            <Image
              src="/images/releases/hero-bg-team-reviewing-laptops.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 1416px, 388px"
              className="object-cover lg:object-top"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(99.99deg,rgba(15,21,27,0.96)_0%,rgba(15,21,27,0.8)_50%,rgba(15,21,27,0.55)_100%)] lg:bg-[linear-gradient(102.21deg,rgba(15,21,27,0.96)_0%,rgba(15,21,27,0.8)_50%,rgba(15,21,27,0.55)_100%)]" />

        <div className="relative mx-auto flex w-full max-w-[1344px] flex-col gap-10 px-5 lg:block lg:px-8">
          {/* Breadcrumb (mobile only) */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[13px] leading-[20.15px] text-white/75 lg:hidden"
          >
            <Link href="/">Home</Link>
            <span aria-hidden>/</span>
            <Link href="/escrow-protection">Payment Protection</Link>
            <span aria-hidden>/</span>
            <span aria-current="page" className="text-white">
              Releases
            </span>
          </nav>

          <div className="flex flex-col gap-7 lg:grid lg:h-[804.84px] lg:grid-cols-12 lg:items-center lg:gap-x-7 lg:gap-y-0">
            {/* Copy */}
            <div className="flex flex-col gap-[22px] lg:col-span-6">
              <Eyebrow tone="mint">Payment protection · Releases</Eyebrow>

              <h1 className="text-[42px] font-semibold leading-[42px] tracking-[-1.68px] text-white max-w-[320px] lg:max-w-none lg:text-[66px] lg:leading-[66px] lg:tracking-[-2.64px]">
                Release only when the right work, authority and payment conditions
                <br />
                <span className="text-[#9ed6cf]">are current.</span>
              </h1>

              <p className="text-[18.5px] leading-[28.68px] text-white/[0.82]">
                ZoikoRum connects funded milestone state, acceptance, approvals, holds and
                provider confirmation to the release action — so authorized users can see what
                is ready, what is blocked and what the payment source has actually confirmed.
              </p>

              <div className="flex flex-col items-start gap-[10px] lg:h-[100px] lg:flex-row lg:gap-5">
                <Link
                  href="/engagement-controls"
                  className="flex min-h-[46px] w-full items-center justify-center gap-[10px] rounded-[10px] bg-white px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-[#141a21] lg:w-auto"
                >
                  Manage an Existing Engagement
                  <ArrowRightIcon />
                </Link>
                <Link
                  href="/enterprises"
                  className="flex min-h-[46px] w-full items-center justify-center rounded-[10px] border border-[#3a4651] px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-white lg:w-auto"
                >
                  Explore Enterprise
                </Link>
                <Link
                  href="/escrow-protection"
                  className="flex min-h-[44px] items-center gap-2 text-[15px] font-[520] leading-[23.25px] text-white lg:hidden"
                >
                  How Payment Protection Works
                  <ArrowRightIcon className="h-4 w-4 text-[#0a6660]" />
                </Link>
              </div>

              {/* Trust chips (mobile only) */}
              <ul className="flex flex-wrap gap-2 lg:hidden">
                {CHIPS.map((chip) => (
                  <li
                    key={chip}
                    className="relative rounded-full border border-white/[0.22] py-[6px] pl-[26px] pr-3 text-[13px] leading-[20.15px] text-white/90"
                  >
                    <span className="absolute left-3 top-1/2 h-[6px] w-[6px] -translate-y-1/2 rounded-[3px] bg-[#9ed6cf]" />
                    {chip}
                  </li>
                ))}
              </ul>

              <p className="border-t border-white/[0.18] pb-[0.28px] pt-[13.14px] text-[13px] leading-[20.15px] text-white/70 lg:hidden">
                Release methods, provider role, fees, settlement timing and availability vary by
                market/program and engagement configuration.
              </p>
            </div>

            {/* Illustrative release summary */}
            <div className="flex flex-col gap-3 lg:col-[8/span_5] lg:w-[574px] lg:justify-self-end">
              {/* Desktop: photo card */}
              <div className="relative hidden h-[533px] flex-col overflow-hidden rounded-[26px] bg-white p-5 shadow-[0px_50px_90px_-40px_rgba(0,0,0,0.6)] lg:flex">
                <Image
                  src="/images/releases/hero-card-team-at-desk.webp"
                  alt=""
                  fill
                  sizes="574px"
                  className="object-cover object-bottom opacity-95"
                />
                <div className="relative flex items-start justify-between pb-[6px]">
                  <div className="relative h-[51.14px] w-[204.89px]">
                    <p className="absolute -top-px left-0 right-0 text-[16px] font-semibold leading-[24.8px] text-[#141a21]">
                      Release summary · M2 v4
                    </p>
                    <p className="absolute left-0 top-[30.5px] w-[206px] text-[12px] leading-[18.6px] text-[#565d67]">
                      Example engagement · synthetic data
                    </p>
                  </div>
                  <MonoTag>Illustrative</MonoTag>
                </div>
              </div>

              {/* Mobile: structured summary card */}
              <div className="relative flex flex-col gap-[6px] rounded-[26px] bg-white p-5 shadow-[0px_50px_90px_-40px_rgba(0,0,0,0.6)] lg:hidden">
                <div className="flex items-start justify-between gap-[10px] pb-[6px]">
                  <div className="flex flex-col gap-[3.4px] pb-[2.29px] pr-[7.72px]">
                    <p className="whitespace-nowrap text-[16px] font-semibold leading-[24.8px] text-[#141a21]">
                      Release summary · M2 v4
                    </p>
                    <p className="text-[12px] leading-[18.6px] text-[#565d67]">
                      Example engagement · synthetic data
                    </p>
                  </div>
                  <MonoTag>Illustrative</MonoTag>
                </div>

                <SummaryRow label="Funding" status={<StatusPill tone="green" size="sm">Confirmed</StatusPill>} done />
                <SummaryRow label="Acceptance · v4" status={<StatusPill tone="green" size="sm">Accepted</StatusPill>} done />
                <SummaryRow
                  label="Release approval"
                  status={<StatusPill tone="amber" size="sm">Required · Budget owner</StatusPill>}
                />
                <SummaryRow label="Hold / dispute" status={<StatusPill tone="green" size="sm">None active</StatusPill>} done />

                <div className="pt-[6px]">
                  <div className="flex items-center justify-between gap-[54.2px] rounded-[14px] bg-[#f6f4ef] px-[14px] py-3">
                    <span className="text-[13.5px] leading-[20.93px] text-[#141a21]">Release amount</span>
                    <span className={`${MONO} text-[15px] font-medium leading-[23.25px] text-[#141a21]`}>
                      12,000.00 EXA*
                    </span>
                  </div>
                </div>

                <div className="min-h-[52px] pt-[6px]">
                  <div className="flex min-h-[46px] w-full items-center justify-center rounded-[10px] bg-[#141a21] px-5 text-center text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-white opacity-55">
                    Review Release — approval required
                  </div>
                </div>

                <p className={`${MONO} pt-[6px] text-[10.5px] leading-[16.27px] text-[#565d67]`}>
                  *Fictional amount · source: payment provider · evaluated [timestamp]
                </p>
              </div>

              <div className="flex min-h-[62.28px] items-center gap-[10px] rounded-full border border-white/[0.24] bg-white/10 py-[10px] pl-[14px] pr-[14px] backdrop-blur-[4px] lg:hidden">
                <span className="h-2 w-[6.58px] shrink-0 rounded-[3.65px] bg-[#e6c98f]" />
                <p className="text-[13px] leading-[20.15px] text-white">
                  Professional payout · Processing (M1) — separate from release
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SummaryRow({
  label,
  status,
  done = false,
}: {
  label: string;
  status: React.ReactNode;
  done?: boolean;
}) {
  return (
    <div className="flex items-center gap-[10px] border-b border-dashed border-[#e2ddd3] py-2">
      {done ? (
        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#0a6660] text-white">
          <CheckSmallIcon />
        </span>
      ) : (
        <span className="h-5 w-5 shrink-0 rounded-[10px] border-2 border-[#b7791f] bg-white" />
      )}
      <span
        className={`flex-1 text-[13.5px] leading-[20.93px] text-[#141a21] ${done ? "" : "pl-[2px]"}`}
      >
        {label}
      </span>
      {status}
    </div>
  );
}
