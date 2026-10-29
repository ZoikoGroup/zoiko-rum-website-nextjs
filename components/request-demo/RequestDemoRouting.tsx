import Image from "next/image";
import Link from "next/link";
import Lines from "./Lines";
import { ArrowRightIcon } from "./icons";

type Row = {
  topic: string;
  d: string[];
  m: string[];
  cta: string;
  href: string;
};

const rows: Row[] = [
  {
    topic: "Security review",
    d: [
      "Reviewed through the Security Overview and Privacy",
      "Center where live — no unsupported certifications",
      "summarized here.",
    ],
    m: [
      "Reviewed through the Security Overview and Privacy",
      "Center where live — no unsupported certifications",
      "summarized here.",
    ],
    cta: "Security Overview",
    href: "/security-compliance",
  },
  {
    topic: "SSO / identity",
    d: ["An evaluation topic, routed to an enterprise technical", "conversation."],
    m: ["An evaluation topic, routed to an enterprise technical", "conversation."],
    cta: "Add to request",
    href: "/request-demo",
  },
  {
    topic: "API / integrations",
    d: ["Developer and API resources are authoritative — no", "undocumented connectors are claimed."],
    m: ["Developer and API resources are authoritative — no", "undocumented connectors are claimed."],
    cta: "Developer resources",
    href: "#",
  },
  {
    topic: "Reporting / exports",
    d: ["Source-linked reporting and evidence; exact formats", "remain source-controlled."],
    m: ["Source-linked reporting and evidence; exact formats", "remain source-controlled."],
    cta: "Records & Exports",
    href: "/audit-and-reporting",
  },
  {
    topic: "Cross-border",
    d: ["Eligibility, regulated services, payment features and other", "capabilities may differ by jurisdiction."],
    m: ["Eligibility, regulated services, payment features and", "other capabilities may differ by jurisdiction."],
    cta: "Add to request",
    href: "/request-demo",
  },
  {
    topic: "Data residency",
    d: ["Not claimed unless an authoritative source defines it."],
    m: ["Not claimed unless an authoritative source defines", "it."],
    cta: "Privacy Center",
    href: "/privacy-center",
  },
];

export default function RequestDemoRouting() {
  return (
    <section id="security" className="scroll-mt-40 mx-auto w-full max-w-[1440px] px-5 lg:px-20 lg:py-12">
      <div className="flex flex-col gap-16 lg:gap-16">
        <div className="flex flex-col gap-[18.855px] lg:gap-5">
          <div className="flex h-[37.19px] items-center gap-[10px] pb-[0.6px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660] lg:h-auto lg:pb-0">
            <span className="h-px w-[17.66px] shrink-0 bg-[#0a6660] lg:w-[18px]" />
            <span>
              <Lines d={["Security, integrations & cross-border"]} m={["Security, integrations & cross-", "border"]} />
            </span>
          </div>
          <h2 className="text-[34px] font-semibold leading-[35.36px] tracking-[-1.19px] text-[#141a21] lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.89px]">
            <span className="lg:hidden">
              Specialist
              <br />
              questions, <span className="text-[#0a6660]">routed</span>
              <br />
              <span className="text-[#0a6660]">to the right path.</span>
            </span>
            <span className="hidden lg:inline">
              Specialist questions,
              <br />
              <span className="text-[#0a6660]">routed to the right path.</span>
            </span>
          </h2>
        </div>

        <div className="flex flex-col gap-[24.01px] lg:grid lg:grid-cols-12 lg:gap-6">
          <ul className="flex flex-col border-t border-[#d3ccbf] lg:col-span-7 lg:self-start">
            {rows.map((r) => (
              <li
                key={r.topic}
                className="flex flex-col items-start gap-1 border-b border-[#e2ddd3] py-4 lg:flex-row lg:items-center lg:gap-4"
              >
                <p className="w-full text-[14.5px] font-semibold leading-[21px] text-[#141a21] lg:w-[180px] lg:shrink-0">
                  {r.topic}
                </p>
                <p className="w-full whitespace-nowrap text-[14.5px] leading-[21px] text-[#565d67] lg:min-w-0 lg:flex-1">
                  <Lines d={r.d} m={r.m} />
                </p>
                <Link
                  href={r.href}
                  className="flex h-[36px] min-h-[36px] shrink-0 items-center gap-[3.3px] text-[13.5px] font-semibold leading-[19.58px] text-[#0a6660]"
                >
                  <span>{r.cta}</span>
                  <ArrowRightIcon className="size-4" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="relative flex h-[300px] items-end overflow-clip rounded-[26px] bg-[#d9d3c8] px-4 pb-4 lg:col-span-4 lg:col-start-9 lg:h-[466.17px]">
            <Image
              src="/images/request-demo/routing-workspace-mobile.webp"
              alt=""
              width={700}
              height={600}
              sizes="350px"
              className="absolute inset-0 size-full object-cover lg:hidden"
            />
            <Image
              src="/images/request-demo/routing-workspace-desktop.webp"
              alt=""
              width={822}
              height={932}
              sizes="411px"
              className="absolute inset-0 hidden size-full object-cover lg:block"
            />
            <div className="relative flex max-w-full flex-col gap-[5.5px] rounded-[22px] border border-white/70 bg-white/[0.93] py-[18px] pl-[18px] pr-[19.58px] backdrop-blur-[9px] lg:gap-[5.125px] lg:pr-[35.76px]">
              <span aria-hidden className="pointer-events-none absolute inset-[-1px] rounded-[22px] shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.4)]" />
              <p className="relative font-[family-name:var(--font-geist-mono)] text-[10.5px] font-medium uppercase leading-[15.75px] tracking-[1.26px] text-[#0a6660]">
                Sensitive documents
              </p>
              <p className="relative whitespace-nowrap text-[14.5px] leading-[21.75px] text-[#141a21]">
                <Lines
                  d={[
                    "If a security or privacy evaluation needs sensitive",
                    "documents later, that happens in an approved",
                    "secure workflow — never through this form.",
                  ]}
                  m={[
                    "If a security or privacy evaluation needs",
                    "sensitive documents later, that happens in",
                    "an approved secure workflow — never",
                    "through this form.",
                  ]}
                />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
