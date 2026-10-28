import {
  ArrowLeftRight,
  ChartNoAxesColumn,
  FileText,
  ShieldCheck,
  UserCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Eyebrow, SectionHeading, sectionX } from "./shared";

const MODES: {
  icon: LucideIcon;
  title: string;
  body: string;
  rule: string;
  claimed: boolean;
}[] = [
  {
    icon: ArrowLeftRight,
    title: "Request / response",
    body: "A system may exchange data and actions through published API contracts.",
    rule: "Exact mechanics come from the approved API source.",
    claimed: true,
  },
  {
    icon: Zap,
    title: "Event-driven",
    body: "A system may react to source-approved events through Webhooks, where available.",
    rule: "The event contract is published.",
    claimed: true,
  },
  {
    icon: UserCheck,
    title: "Human-in-the-loop",
    body: "Integration can support a workflow without replacing accountable approval or decision authority.",
    rule: "The authority model is source-backed.",
    claimed: true,
  },
  {
    icon: ChartNoAxesColumn,
    title: "Read / reporting",
    body: "Data may be exported or consumed where permissioned and supported.",
    rule: "Records, Reporting and Data Protection sources allow it.",
    claimed: true,
  },
  {
    icon: ShieldCheck,
    title: "Enterprise identity",
    body: "Identity / SSO may be an enterprise concern.",
    rule: "Exact capability comes from Enterprise / Security sources.",
    claimed: true,
  },
  {
    icon: FileText,
    title: "Batch / file import–export",
    body: "Not presented as supported just because it’s common.",
    rule: "Requires an explicit technical source before any public mention.",
    claimed: false,
  },
];

export default function IntegrationModesSection() {
  return (
    <section
      id="modes"
      className="scroll-mt-24 border-y border-[#E7E4DA] bg-white py-20 lg:py-32"
    >
      <div className={sectionX}>
        <Eyebrow>Integration modes</Eyebrow>
        <SectionHeading
          lead="A safe conceptual taxonomy —"
          accent="mechanics stay with the source."
          className="max-w-[620px]"
        />

        <ul className="mt-14 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {MODES.map(({ icon: Icon, title, body, rule, claimed }) => (
            <li
              key={title}
              className={`flex flex-col items-center rounded-3xl border px-6 pb-6 pt-6 text-center ${
                claimed
                  ? "border-[#12181D]/[0.08] bg-white"
                  : "border-dashed border-[#12181D]/10 bg-[#FAF8F3]"
              }`}
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                  claimed
                    ? "bg-[#E2EEEA] text-[#0F6B5E]"
                    : "bg-[#F5E3C8] text-[#8A5A12]"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-[#12181D]">
                {title}
              </h3>
              <p className="mb-4 mt-3 text-sm leading-6 text-[#2B3338]">{body}</p>
              <p className="mt-auto w-full border-t border-dashed border-[#DCD6C6] pt-3 text-left text-xs leading-5 text-[#4B5650]">
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                    claimed ? "text-[#0F6B5E]" : "text-[#A0661A]"
                  }`}
                >
                  {claimed ? "Published when" : "Not claimed"}
                </span>{" "}
                · {rule}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
