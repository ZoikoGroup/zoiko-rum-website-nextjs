import Link from "next/link";
import { Eyebrow, SectionHeading, sectionX } from "./shared";

const ROWS = [
  {
    q: "Is a developer-facing API operational?",
    route: "API Status",
    href: "/developers/status",
    rule: "Health is never hard-coded here.",
  },
  {
    q: "Is broader ZoikoRum service affected?",
    route: "Service Status",
    href: "/service-status",
    rule: "Shared incident source — no conflicting local state.",
  },
  {
    q: "Is my account or integration failing?",
    route: "Help Center",
    href: "/resources/help",
    rule: "One report never implies a global incident.",
  },
  {
    q: "Is a vulnerability involved?",
    route: "Responsible Disclosure",
    href: "/responsible-disclosure",
    rule: "No exploit details in generic feedback.",
  },
  {
    q: "Is historical uptime available?",
    route: "API Status",
    href: "/developers/status",
    rule: "Only if the source publishes it — no invented SLA.",
  },
] as const;

export default function StatusSupportSection() {
  return (
    <section id="status-support" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className={sectionX}>
        <Eyebrow>Status, change &amp; support</Eyebrow>
        <SectionHeading
          lead={
            <>
              Live state lives elsewhere
              <br className="hidden sm:block" />
            </>
          }
          accent="— never on this page."
        />

        <div className="mt-14 overflow-hidden rounded-3xl border border-[#E7E4DA]">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="hidden bg-[#F4F2EC] font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B7280] md:table-header-group">
              <tr>
                <th scope="col" className="px-5 py-4 font-normal">Question</th>
                <th scope="col" className="px-5 py-4 font-normal">Authoritative route</th>
                <th scope="col" className="px-5 py-4 font-normal">Overview rule</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr
                  key={r.q}
                  className="flex flex-col gap-1 border-t border-[#E7E4DA] px-5 py-4 first:border-t-0 md:table-row md:px-0 md:py-0 md:first:border-t"
                >
                  <th
                    scope="row"
                    className="font-medium text-[#12181D] md:w-[38%] md:px-5 md:py-4"
                  >
                    {r.q}
                  </th>
                  <td className="md:w-[26%] md:px-5 md:py-4">
                    <Link
                      href={r.href}
                      className="font-semibold text-[#0F6B5E] hover:underline"
                    >
                      {r.route}
                    </Link>
                  </td>
                  <td className="text-[#4A3510] md:px-5 md:py-4">{r.rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
