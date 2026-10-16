import Link from "next/link";
import type { ReactNode } from "react";
import Lines from "./Lines";
import { ArrowRightIcon } from "./icons";

const stroke = {
  fill: "none",
  strokeWidth: 1.33333,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Svg20({ d, color }: { d: string; color: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="none">
      <path d={d} stroke={color} {...stroke} />
    </svg>
  );
}

type Card = {
  title: string;
  d: string[];
  m: string[];
  icon: string;
  /** mobile card height */
  mh: string;
  /** desktop row height */
  dh: string;
};

const cards: Card[] = [
  {
    title: "Eligibility",
    d: ["Only professionals meeting selected", "engagement requirements proceed, where", "applicable."],
    m: ["Only professionals meeting selected", "engagement requirements proceed, where", "applicable."],
    icon: "M10 2.5L15.8333 5V9.58333C15.8333 13.25 13.3333 16.3333 10 17.5C6.66667 16.3333 4.16667 13.25 4.16667 9.58333V5L10 2.5Z",
    mh: "h-[192.56px]",
    dh: "lg:h-[192.56px]",
  },
  {
    title: "Authority",
    d: ["Requester, approver, budget owner and", "acceptance authority can be explicit."],
    m: ["Requester, approver, budget owner and", "acceptance authority can be explicit."],
    icon: "M8.75 10.4167L15.8333 3.33333M13.3333 5.83333L15 7.5M3.75 12.5C3.75 13.2735 4.05729 14.0154 4.60427 14.5624C5.15125 15.1094 5.89312 15.4167 6.66667 15.4167C7.44021 15.4167 8.18208 15.1094 8.72906 14.5624C9.27604 14.0154 9.58333 13.2735 9.58333 12.5C9.58333 11.7265 9.27604 10.9846 8.72906 10.4376C8.18208 9.89062 7.44021 9.58333 6.66667 9.58333C5.89312 9.58333 5.15125 9.89062 4.60427 10.4376C4.05729 10.9846 3.75 11.7265 3.75 12.5Z",
    mh: "h-[171.56px]",
    dh: "lg:h-[192.56px]",
  },
  {
    title: "Policy",
    d: ["Configurable enterprise rules can", "determine what requires review or", "approval."],
    m: ["Configurable enterprise rules can determine", "what requires review or approval."],
    icon: "M3.33333 4.16667H16.6667L11.6667 10.4167V15.8333L8.33333 17.0833V10.4167L3.33333 4.16667Z",
    mh: "h-[171.56px]",
    dh: "lg:h-[192.56px]",
  },
  {
    title: "Contracts & change",
    d: ["Approved versions remain connected to", "approvals and downstream state."],
    m: ["Approved versions remain connected to", "approvals and downstream state."],
    icon: "M15 5.83333L11.6667 2.5H5.83333V17.5H15V5.83333ZM11.6667 2.5V5.83333H15",
    mh: "h-[171.56px]",
    dh: "lg:h-[192.56px]",
  },
  {
    title: "Payment controls",
    d: ["Funding and release dependencies can", "follow supported milestone, approval and", "dispute state."],
    m: ["Funding and release dependencies can follow", "supported milestone, approval and dispute", "state."],
    icon: "M6.66667 8.33333V5.83333C6.66667 4.94928 7.01786 4.10143 7.64298 3.47631C8.2681 2.85119 9.11595 2.5 10 2.5C10.8841 2.5 11.7319 2.85119 12.357 3.47631C12.9821 4.10143 13.3333 4.94928 13.3333 5.83333V8.33333M3.33333 8.33333H16.6667V16.6667H3.33333V8.33333Z",
    mh: "h-[192.56px]",
    dh: "lg:h-[223.56px]",
  },
  {
    title: "Evidence",
    d: ["Key actions, versions and approvals", "remain source-linked for reporting and", "export."],
    m: ["Key actions, versions and approvals remain", "source-linked for reporting and export."],
    icon: "M2.5 10.8333L10 15L17.5 10.8333M10 2.5L17.5 6.66667L10 10.8333L2.5 6.66667L10 2.5Z",
    mh: "h-[171.56px]",
    dh: "lg:h-[223.56px]",
  },
  {
    title: "Exceptions",
    d: ["Overrides are intentional, permissioned,", "reasoned and recorded — not invisible", "shortcuts."],
    m: ["Overrides are intentional, permissioned,", "reasoned and recorded — not invisible", "shortcuts."],
    icon: "M10 8.33333V11.6667M10 14.5833V14.5917M10 3.33333L17.5 16.6667H2.5L10 3.33333Z",
    mh: "h-[192.56px]",
    dh: "lg:h-[223.56px]",
  },
];

function CardShell({
  dark,
  height,
  icon,
  title,
  children,
}: {
  dark?: boolean;
  height: string;
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className={`relative min-h-[170px] ${height} ${dark ? "bg-[#0f151b]" : "bg-[#f6f4ef]"}`}>
      <span
        className={`absolute left-6 top-6 flex size-10 flex-col items-center rounded-xl py-[10px] ${
          dark ? "bg-[#16302f]" : "bg-[#e1eeeb]"
        }`}
      >
        {icon}
      </span>
      <h3
        className={`absolute left-6 right-6 top-[71px] whitespace-nowrap pb-[0.56px] text-[16.5px] font-semibold leading-[25.58px] ${
          dark ? "text-white" : "text-[#141a21]"
        }`}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function RequestDemoControls() {
  return (
    <section id="controls" className="scroll-mt-40">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-16 px-5 lg:px-0 lg:pt-12">
        <div className="flex flex-col gap-[19.18px] lg:w-[736.66px] lg:gap-5">
          <div className="flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660]">
            <span className="h-px w-[18px] shrink-0 bg-[#0a6660]" />
            <span className="whitespace-nowrap">Enterprise control proof</span>
          </div>
          <h2 className="pb-[0.54px] text-[34px] font-semibold leading-[35.36px] tracking-[-1.19px] text-[#141a21] lg:pb-0 lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.89px]">
            <span className="whitespace-nowrap">The controls you’ll</span>
            <br />
            <span className="whitespace-nowrap text-[#0a6660]">see in the demo.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-px overflow-clip rounded-[26px] border border-[#e2ddd3] bg-[#e2ddd3] lg:grid lg:grid-cols-4">
          {cards.map((c) => (
            <CardShell
              key={c.title}
              title={c.title}
              height={`${c.mh} ${c.dh}`}
              icon={<Svg20 d={c.icon} color="#0a6660" />}
            >
              <p className="absolute left-6 right-6 top-[105.56px] whitespace-nowrap text-[14px] leading-[21px] text-[#565d67]">
                <Lines d={c.d} m={c.m} />
              </p>
            </CardShell>
          ))}

          <CardShell
            dark
            title="See it in context"
            height="h-[223.56px] lg:h-[223.56px]"
            icon={<Svg20 d="M4.16667 10H15.8333M10.8333 15L15.8333 10L10.8333 5" color="#9ed6cf" />}
          >
            <p className="absolute left-6 right-6 top-[105.56px] whitespace-nowrap text-[14px] leading-[21px] text-[#a7b0b8]">
              Choose these as your demo focus in the
              <br />
              request form.
            </p>
            <Link
              href="#request-demo-form"
              className="absolute left-6 right-6 top-[155.56px] flex min-h-[44px] items-center gap-2 py-[10px] text-[15px] font-[520] leading-[23.25px] text-white"
            >
              <span className="whitespace-nowrap">Back to the form</span>
              <ArrowRightIcon className="size-4" />
            </Link>
          </CardShell>
        </div>
      </div>
    </section>
  );
}
