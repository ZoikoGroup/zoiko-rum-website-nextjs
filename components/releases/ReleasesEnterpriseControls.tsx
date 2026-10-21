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

const CONTAINER = "mx-auto w-full max-w-[1344px] px-5 lg:px-8";

const ROLES = [
  {
    title: "Requester",
    text: "Initiates the engagement — cannot release because they asked.",
    src: "/images/releases/avatar-requester.webp",
  },
  {
    title: "Acceptance authority",
    text: "Accepts the exact milestone version — acceptance moves no money.",
    src: "/images/releases/state-acceptance-woman-in-red-sweater.webp",
  },
  {
    title: "Approver",
    text: "Release/budget decision routed through Approval Workflows.",
    src: "/images/releases/avatar-approver.webp",
  },
  {
    title: "Release authority",
    text: "Submits the reviewed, revalidated release command.",
    src: "/images/releases/state-payout-smiling-man-in-teal-jersey.webp",
  },
] as const;

const GUARDRAILS = [
  {
    title: "Policy-bound",
    text: "Controls tied to the exact engagement context and version.",
  },
  {
    title: "No invisible override",
    text: "Exceptions stay visible in the evidence record.",
  },
  {
    title: "Support boundaries",
    text: "Support never silently gains release authority.",
  },
  {
    title: "AI boundary",
    text: "AI may explain — it cannot release, approve or override.",
  },
] as const;

export default function ReleasesEnterpriseControls() {
  return (
    <section
      id="enterprise"
      className="relative scroll-mt-[118px] overflow-hidden bg-[#0f151b] py-16 lg:px-12 lg:py-32"
    >
      <div className="absolute inset-0 bg-[#d9d3c8]">
        <div className="absolute inset-0 opacity-[0.28]">
          <Image
            src="/images/releases/enterprise-controls-office-bg.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className={`${CONTAINER} relative flex flex-col gap-6`}>
        <div className="flex flex-col gap-5 lg:grid lg:h-[207.06px] lg:grid-cols-12 lg:items-end lg:gap-x-6 lg:gap-y-0">
          <div className="flex flex-col gap-[18.9px] lg:col-span-7 lg:gap-5">
            <Eyebrow tone="monte">Enterprise controls</Eyebrow>
            <h2 className="text-[34px] font-semibold leading-[35.36px] tracking-[-1.19px] text-white lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.89px]">
              Separate the people<br />who request, accept,<br />approve <span className="text-[#9ed6cf]">and release.</span>
            </h2>
          </div>
          <div className="lg:col-[9/span_4]">
            <Link
              href="/enterprises"
              className="inline-flex min-h-[46px] items-center justify-center rounded-[10px] bg-white px-5 text-[15px] font-[520] leading-[23.25px] tracking-[-0.075px] text-[#141a21]"
            >
              Enterprise Access
            </Link>
          </div>
        </div>

        <ul className="flex flex-col gap-3 pt-10 lg:flex-row">
          {ROLES.map((role) => (
            <li
              key={role.title}
              className="flex flex-col gap-[8.8px] rounded-[20px] border border-white/[0.16] bg-[#161f27]/70 p-[18px] lg:min-w-px lg:flex-1"
            >
              <span className="relative size-[52px] shrink-0 overflow-hidden rounded-[26px] bg-[#d9d3c8]">
                <Image src={role.src} alt="" fill sizes="52px" className="object-cover" />
              </span>
              <h3 className="pb-[0.8px] text-[16px] font-semibold leading-[24.8px] text-white">
                {role.title}
              </h3>
              <p className="text-[13.5px] leading-[19.58px] text-[#a7b0b8]">{role.text}</p>
            </li>
          ))}
        </ul>

        <ul className="flex flex-col gap-3 lg:flex-row">
          {GUARDRAILS.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-[6px] rounded-[18px] border border-[#141a21]/[0.07] bg-[#161f27]/80 px-[18px] pb-[18px] pt-[17px] lg:min-w-px lg:flex-1"
            >
              <h3 className="pb-[0.8px] text-[16px] font-semibold leading-[24.8px] text-white">
                {item.title}
              </h3>
              <p className="text-[14px] leading-[21px] text-[#a7b0b8]">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
