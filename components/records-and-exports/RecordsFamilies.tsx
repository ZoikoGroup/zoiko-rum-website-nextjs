import Image from "next/image";
import Link from "next/link";
import Lines from "@/components/request-demo/Lines";

type Family = {
  eyebrow: string;
  title: { d: string[]; m: string[] };
  desc: { d: string[]; m: string[] };
  link: string;
  href: string;
  img: string;
  imgW: number;
  imgH: number;
  /** Image placement inside the card: mobile classes, then lg: classes. */
  imgClass: string;
};

const families: Family[] = [
  {
    eyebrow: "Contract & scope",
    title: { d: ["Agreement, SOW and change versions"], m: ["Agreement, SOW and change", "versions"] },
    desc: {
      d: ["Agreement, SOW and change versions can remain connected to the engagement record."],
      m: ["Agreement, SOW and change versions can", "remain connected to the engagement record."],
    },
    link: "Contracts / SOW",
    href: "/statements-of-work",
    img: "/images/records-and-exports/families-contract.webp",
    imgW: 1200,
    imgH: 684,
    imgClass:
      "h-full w-[117.9%] left-[-8.95%] top-0 lg:h-[168.91%] lg:w-full lg:left-0 lg:top-[-34.45%]",
  },
  {
    eyebrow: "Authority & decisions",
    title: { d: ["Who decided, on which version"], m: ["Who decided, on which version"] },
    desc: {
      d: ["Approval and exception records can show who decided, on which", "version and under what authority where permitted."],
      m: ["Approval and exception records can show who", "decided, on which version and under what", "authority where permitted."],
    },
    link: "Approval Workflows",
    href: "/approval-workflows",
    img: "/images/records-and-exports/families-approver.webp",
    imgW: 700,
    imgH: 1050,
    imgClass:
      "h-[223.2%] w-full left-0 top-[-61.6%] lg:h-[315.1%] lg:top-[-107.55%]",
  },
  {
    eyebrow: "Delivery & acceptance",
    title: { d: ["Submissions stay traceable"], m: ["Submissions stay traceable"] },
    desc: {
      d: ["Milestone submissions, permitted evidence references", "and acceptance state can remain traceable."],
      m: ["Milestone submissions, permitted evidence", "references and acceptance state can remain", "traceable."],
    },
    link: "Milestones",
    href: "/milestones",
    img: "/images/records-and-exports/families-delivery.webp",
    imgW: 1200,
    imgH: 801,
    imgClass:
      "h-full w-[100.73%] left-[-0.37%] top-0 lg:h-[111.37%] lg:w-full lg:left-0 lg:top-[-5.68%]",
  },
  {
    eyebrow: "Payment references",
    title: { d: ["State, never secrets"], m: ["State, never secrets"] },
    desc: {
      d: ["Supported payment-state references can be included", "without exposing payment secrets or moving money."],
      m: ["Supported payment-state references can be", "included without exposing payment secrets or", "moving money."],
    },
    link: "Payment Protection",
    href: "/escrow-protection",
    img: "/images/records-and-exports/families-payment.webp",
    imgW: 900,
    imgH: 1276,
    imgClass:
      "h-[210.97%] w-full left-0 top-[-55.48%] lg:h-[236.67%] lg:top-[-68.34%]",
  },
  {
    eyebrow: "Disputes",
    title: { d: ["Linked, still governed"], m: ["Linked, still governed"] },
    desc: {
      d: ["Permitted case state and evidence references can", "remain linked while restricted material stays governed."],
      m: ["Permitted case state and evidence references", "can remain linked while restricted material stays", "governed."],
    },
    link: "Dispute Resolution",
    href: "/dispute-resolution",
    img: "/images/records-and-exports/families-dispute.webp",
    imgW: 1100,
    imgH: 1170,
    imgClass:
      "h-[158.27%] w-full left-0 top-[-29.13%] lg:h-[177.56%] lg:top-[-38.78%]",
  },
  {
    eyebrow: "Trust & eligibility",
    title: { d: ["Status, not documents"], m: ["Status, not documents"] },
    desc: {
      d: ["Approved verification/eligibility state can be referenced", "without exporting private credential material by default."],
      m: ["Approved verification/eligibility state can be", "referenced without exporting private credential", "material by default."],
    },
    link: "Trust & Verification",
    href: "#",
    img: "/images/records-and-exports/families-trust.webp",
    imgW: 500,
    imgH: 500,
    imgClass:
      "h-[148.8%] w-full left-0 top-[-24.4%] lg:h-[166.93%] lg:top-[-33.47%]",
  },
  {
    eyebrow: "Controls & exceptions",
    title: { d: ["Outcomes with context"], m: ["Outcomes with context"] },
    desc: {
      d: ["Control and exception outcomes can remain connected", "to scope, policy and decision context."],
      m: ["Control and exception outcomes can remain", "connected to scope, policy and decision context."],
    },
    link: "Engagement Controls",
    href: "/engagement-controls",
    img: "/images/records-and-exports/families-controls.webp",
    imgW: 1200,
    imgH: 801,
    imgClass:
      "h-full w-[100.73%] left-[-0.37%] top-0 lg:h-[111.37%] lg:w-full lg:left-0 lg:top-[-5.68%]",
  },
  {
    eyebrow: "Audit history",
    title: { d: ["Timeline and report context"], m: ["Timeline and report context"] },
    desc: {
      d: ["Material actions can be inspected in timeline/report", "context and handed into a package where supported."],
      m: ["Material actions can be inspected in", "timeline/report context and handed into a", "package where supported."],
    },
    link: "Audit & Reporting",
    href: "/audit-and-reporting",
    img: "/images/records-and-exports/families-audit.webp",
    imgW: 800,
    imgH: 533,
    imgClass:
      "h-full w-[100.87%] left-[-0.43%] top-0 lg:h-[111.22%] lg:w-full lg:left-0 lg:top-[-5.61%]",
  },
];

function WhiteArrow() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" className="size-4 shrink-0">
      <path
        d="M3.33398 8H12.6673M8.66732 12L12.6673 8L8.66732 4"
        stroke="white"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function RecordsFamilies() {
  return (
    <section id="families" className="mt-[143px] scroll-mt-40 lg:mt-[94px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 px-5 lg:px-20">
        <div className="flex flex-col gap-[18.78px] lg:grid lg:h-[150.91px] lg:grid-cols-12 lg:items-end lg:gap-x-6 lg:gap-y-0">
          <div className="flex w-[372px] max-w-full flex-col gap-[18.86px] lg:col-span-7 lg:w-auto lg:gap-5">
            <div className="flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660]">
              <span className="h-px w-[18px] shrink-0 bg-[#0a6660]" />
              <span className="whitespace-nowrap">What belongs in an engagement record</span>
            </div>
            <h2 className="whitespace-nowrap text-[34px] font-semibold leading-[35.36px] tracking-[-1.19px] text-[#141a21] lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.89px]">
              <span className="lg:hidden">
                Eight record
                <br />
                families — <span className="text-[#0a6660]">each</span>
                <br />
                <span className="text-[#0a6660]">owned at its source.</span>
              </span>
              <span className="hidden lg:inline">
                Eight record families —
                <br />
                <span className="text-[#0a6660]">each owned at its source.</span>
              </span>
            </h2>
          </div>
          <p className="max-w-[656.37px] pr-[1.69px] text-[16.5px] leading-[25.58px] text-[#565d67] lg:col-span-4 lg:col-start-9 lg:pr-0">
            A retrieval taxonomy, not a second ledger. Source
            <br />
            domains stay authoritative.
          </p>
        </div>

        <div className="flex flex-col justify-center gap-[14px] lg:flex-row lg:flex-wrap lg:justify-start">
          {families.map((f, i) => {
            return (
              <article
                key={f.eyebrow}
                className={`relative flex h-[250px] items-end overflow-clip rounded-[26px] bg-[#d9d3c8] max-lg:w-full ${i === 0 ? "lg:w-[calc((100%-14px)*0.58519)]" : i === 1 ? "lg:w-[calc((100%-14px)*0.41481)]" : "lg:w-[calc((100%-28px)/3)]"}`}
              >
                <Image
                  src={f.img}
                  alt=""
                  width={f.imgW}
                  height={f.imgH}
                  sizes="(min-width: 1024px) 741px, 440px"
                  className={`pointer-events-none absolute max-w-none ${f.imgClass}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,21,27,0.88)] via-[rgba(15,21,27,0.35)] via-[55%] to-[rgba(15,21,27,0.05)]" />
                <div className="relative flex w-full flex-col items-start gap-2 p-[22px]">
                  <div className="font-[family-name:var(--font-geist-mono)] text-[10.5px] uppercase leading-[16.27px] tracking-[1.26px] text-[#9ed6cf]">
                    {f.eyebrow}
                  </div>
                  <h3 className="text-[22px] font-semibold leading-[34.1px] tracking-[-0.33px] text-white max-lg:whitespace-nowrap">
                    <Lines d={f.title.d} m={f.title.m} />
                  </h3>
                  <p className="text-[14.5px] leading-[21.75px] text-white/[0.86] max-lg:whitespace-nowrap">
                    <Lines d={f.desc.d} m={f.desc.m} />
                  </p>
                  <Link
                    href={f.href}
                    className="flex min-h-[36px] items-center gap-[6px] whitespace-nowrap pb-[7.97px] pt-[7.03px] text-[13.5px] font-[540] leading-[20.93px] text-white"
                  >
                    <span>{f.link}</span>
                    <WhiteArrow />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
