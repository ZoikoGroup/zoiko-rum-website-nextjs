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
  { eyebrow: "Start", label: "Post a Requirement →", href: "/post-a-requirement" },
  { eyebrow: "Organizations", label: "Enterprise Access →", href: "/enterprises" },
  { eyebrow: "Help", label: "Payment Support →", href: "/payment-protection/support" },
] as const;

// Present in the 412px Figma frame only — the 1440px frame has no equivalent
// section, so this is hidden from lg up.
export default function ReleasesNextStep() {
  return (
    <section id="next-step" className="flex flex-col gap-6 py-16 lg:hidden">
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-6 px-5">
        <div className="relative flex min-h-[520px] items-end overflow-hidden rounded-[32px] bg-[#d9d3c8]">
          <Image
            src="/images/releases/next-step-team-in-open-office.webp"
            alt="A team planning their next engagement"
            fill
            sizes="(max-width: 1023px) 100vw, 0px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,21,27,0.88)_0%,rgba(15,21,27,0.55)_55%,rgba(15,21,27,0.2)_100%)]" />

          <div className="relative flex w-full max-w-[720px] flex-col px-[26px] pb-[29px] pt-[25.5px]">
            <Eyebrow tone="mint">Next step</Eyebrow>
            <h2 className="mt-[17.5px] text-[34px] font-semibold leading-[35.36px] tracking-[-1.088px] text-white">
              Clearer release<br /> decisions{" "}
              <span className="text-[#9ed6cf]">
                from<br />accepted work<br />through settlement.
              </span>
            </h2>
            <p className="mt-[17.8px] text-[16.5px] leading-[25.58px] text-white/[0.86]">
              See when a funded milestone is ready, who can act, what the payment source confirmed
              and what remains before payout is complete.
            </p>
            <div className="mt-[19.1px] flex flex-col gap-[10px]">
              {LINKS.map((link) => (
                <Link
                  key={link.eyebrow}
                  href={link.href}
                  className="flex flex-col gap-[3px] rounded-[14px] border border-white/25 bg-[#0f151b]/50 p-[14px] backdrop-blur-[3px]"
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

        <div className="flex flex-col gap-[4.97px] rounded-[18px] border border-[#e2ddd3] bg-white px-5 pb-[18.56px] pt-[18px]">
          <p
            className={`${MONO} text-[10.5px] font-medium uppercase leading-[16.8px] tracking-[1.26px] text-[#6b717a]`}
          >
            Boundary
          </p>
          <p className="text-[13.5px] leading-[21.6px] text-[#2a313a]">
            ZoikoRum provides marketplace and engagement infrastructure. Payment-release features,
            provider roles, funding/release methods, fees, settlement, payout, refunds and dispute
            handling can vary by market, program and engagement configuration. Milestone acceptance
            does not itself guarantee or execute payment release, and a confirmed release does not
            necessarily mean professional payout or bank settlement is complete. The applicable
            signed-in flow, authoritative payment source and governing terms control the current
            engagement.
          </p>
        </div>
      </div>
    </section>
  );
}
