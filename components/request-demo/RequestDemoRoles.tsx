import Image from "next/image";
import Link from "next/link";
import Lines from "./Lines";
import { ArrowRightIcon } from "./icons";

type Role = {
  name: string;
  slug: string;
  img: string;
  imgClass?: string;
  desc: { d: string[]; m: string[] };
  /** Mobile only: link label/role wrap onto two lines and the arrow is pinned right. */
  wrap?: { label: string[]; role: string[]; roleW: string };
  /** Mobile card height (Figma frame). */
  mh: string;
};

const roles: Role[] = [
  {
    name: "Procurement",
    slug: "procurement",
    img: "/images/request-demo/roles-card-procurement.webp",
    desc: {
      d: ["Sourcing, policy, approvals, contracts,", "portfolio visibility and evidence."],
      m: ["Sourcing, policy, approvals,", "contracts, portfolio visibility and", "evidence."],
    },
    wrap: { label: ["Request a demo", "as"], role: ["Procurement"], roleW: "max-lg:w-[79.3px]" },
    mh: "max-lg:h-[169px]",
  },
  {
    name: "Legal / Compliance",
    slug: "legal-compliance",
    img: "/images/request-demo/roles-card-legal.webp",
    desc: {
      d: ["Eligibility context, authority, terms and", "change, exceptions and audit evidence."],
      m: ["Eligibility context, authority, terms", "and change, exceptions and audit", "evidence."],
    },
    wrap: { label: ["Request a", "demo as"], role: ["Legal /", "Compliance"], roleW: "max-lg:w-[92.91px]" },
    mh: "max-lg:h-[169px]",
  },
  {
    name: "Finance",
    slug: "finance",
    img: "/images/request-demo/roles-card-finance.webp",
    desc: {
      d: ["Budget and payment authority, payment-", "state visibility, records and reconciliation", "context."],
      m: ["Budget and payment authority,", "payment-state visibility, records", "and reconciliation context."],
    },
    mh: "max-lg:h-[157.72px]",
  },
  {
    name: "Operations / Program",
    slug: "operations-program",
    img: "/images/request-demo/roles-card-operations.webp",
    desc: {
      d: ["Repeatable program setup, engagement", "visibility and exception handling."],
      m: ["Repeatable program setup,", "engagement visibility and", "exception handling."],
    },
    wrap: { label: ["Request a", "demo as"], role: ["Operations /", "Program"], roleW: "max-lg:w-[97.8px]" },
    mh: "max-lg:h-[169px]",
  },
  {
    name: "Security / IT",
    slug: "security-it",
    img: "/images/request-demo/roles-card-security.webp",
    imgClass: "lg:opacity-90",
    desc: {
      d: ["SSO/identity, APIs/integrations, data", "handling, security review and system", "boundaries."],
      m: ["SSO/identity, APIs/integrations,", "data handling, security review", "and system boundaries."],
    },
    wrap: { label: ["Request a demo", "as"], role: ["Security /", "IT"], roleW: "max-lg:w-[71.91px]" },
    mh: "max-lg:h-[169px]",
  },
  {
    name: "Executive",
    slug: "executive",
    img: "/images/request-demo/roles-card-executive.webp",
    desc: {
      d: ["Operating model, governance outcomes and", "enterprise adoption path."],
      m: ["Operating model, governance", "outcomes and enterprise", "adoption path."],
    },
    mh: "max-lg:h-[157.72px]",
  },
];

export default function RequestDemoRoles() {
  return (
    <section id="roles" className="scroll-mt-40">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 px-5 lg:px-20">
        <div className="flex flex-col gap-[18.78px] lg:grid lg:h-[198.91px] lg:grid-cols-12 lg:items-end lg:gap-x-6 lg:gap-y-0 lg:pt-12">
          <div className="flex flex-col gap-[19.18px] lg:col-span-7 lg:gap-[20.01px]">
            <div className="flex h-[37.19px] items-center gap-[10px] pb-[0.6px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660] lg:h-auto lg:pb-0">
              <span className="h-px w-[13.25px] shrink-0 bg-[#0a6660] lg:w-[18px]" />
              <span>
                <Lines
                  d={["Built for the teams that govern external expertise"]}
                  m={["Built for the teams that govern", "external expertise"]}
                />
              </span>
            </div>
            <h2 className="pb-[0.54px] text-[34px] font-semibold leading-[35.36px] tracking-[-1.19px] text-[#141a21] lg:pb-0 lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.89px]">
              A demo shaped
              <br />
              <span className="text-[#0a6660]">around your role.</span>
            </h2>
          </div>
          <p className="max-w-[656.37px] pr-[1.03px] text-[16.5px] leading-[25.58px] text-[#565d67] lg:col-span-4 lg:col-start-9 lg:pr-0">
            <Lines
              d={["Pick your role to pre-fill the request with a suggested", "focus — you can change it anytime."]}
              m={["Pick your role to pre-fill the request with a", "suggested focus — you can change it anytime."]}
            />
          </p>
        </div>

        <div className="flex flex-col gap-[14px] lg:grid lg:grid-cols-3 lg:gap-[14px]">
          {roles.map((r) => {
            const three = r.desc.d.length === 3;
            return (
              <article
                key={r.slug}
                className={`flex items-center gap-4 rounded-[22px] border border-[#141a21]/[0.07] bg-white p-[14px] lg:h-[157.03px] ${r.mh}`}
              >
                <span className="relative size-[96px] shrink-0 overflow-clip rounded-[18px] bg-[#d9d3c8]">
                  <Image
                    src={r.img}
                    alt=""
                    width={96}
                    height={96}
                    className={`size-full object-cover ${r.imgClass ?? ""}`}
                  />
                </span>
                <div
                  className={`flex min-w-px flex-1 flex-col items-start gap-[3.1px] ${
                    three ? "" : "lg:gap-[2.8px]"
                  }`}
                >
                  <h3 className="w-full text-[17px] font-semibold leading-[26.35px] text-[#141a21]">{r.name}</h3>
                  <p className={`w-full text-[13.5px] leading-[19.58px] text-[#565d67] ${three ? "lg:pb-[0.63px]" : ""}`}>
                    <Lines d={r.desc.d} m={r.desc.m} />
                  </p>
                  <Link
                    href={`/request-demo?role=${r.slug}`}
                    className={`flex min-h-[32px] items-center gap-[3.57px] whitespace-nowrap text-[13px] font-[540] leading-[20.15px] text-[#0a6660] lg:w-auto lg:py-[7.5px] ${
                      r.wrap ? "w-[208px] py-[2.95px]" : "py-[7.4px]"
                    }`}
                  >
                    <span>
                      {r.wrap ? (
                        <Lines d={["Request a demo as"]} m={r.wrap.label} />
                      ) : (
                        "Request a demo as"
                      )}
                    </span>
                    <span className={r.wrap ? `${r.wrap.roleW} max-lg:ml-auto lg:w-auto` : ""}>
                      {r.wrap ? <Lines d={[r.name]} m={r.wrap.role} /> : r.name}
                    </span>
                    <ArrowRightIcon className="ml-[0.43px] size-4 shrink-0" />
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
