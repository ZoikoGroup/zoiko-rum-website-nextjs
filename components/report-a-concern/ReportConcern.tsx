import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PATHS = [
  {
    title: "Unsafe, abusive or suspicious",
    sub: "Safety & integrity",
    active: true,
  },
  {
    title: "Disagreement about the work",
    sub: "Scope · delivery · acceptance",
    active: false,
  },
  {
    title: "Account or security issue",
    sub: "Compromise · phishing · vulnerability",
    active: false,
  },
  {
    title: "Payment looks wrong",
    sub: "Charge · payout · refund",
    active: false,
  },
  { title: "A review feels unfair", sub: "Review content", active: false },
] as const;

// Layout constants shared by the option list and the connector SVG (px)
const ITEM_H = 52;
const GAP = 14;
const TOTAL_H = PATHS.length * ITEM_H + (PATHS.length - 1) * GAP;
const START_Y = TOTAL_H / 2;
const CONN_W = 60;

const centerY = (i: number) => ITEM_H / 2 + i * (ITEM_H + GAP);
const curve = (y: number) =>
  `M0 ${START_Y} C ${CONN_W / 2} ${START_Y}, ${CONN_W / 2} ${y}, ${CONN_W} ${y}`;

export default function ReportConcern() {
  return (
    <section className="w-full bg-[#F7F5F0] p-2 font-sans sm:p-4">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[32px] text-white sm:rounded-[40px]">
        <Image
          src="/images/rep/1.png"
          alt="Colleagues working together around a table"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1B2328]/90 via-[#1B2328]/70 to-[#1B2328]/20"
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-1 items-center gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1.2fr_1fr] lg:gap-10 lg:px-[60px] lg:py-[60px]">
          {/* Left column */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9ED6CF]">
              Trust &amp; safety · Report a concern
            </p>
            <h1 className="mt-6 max-w-[500px] text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[48px] lg:text-[54px]">
              Report something that does not feel right —{" "}
              <span className="text-[#8FD0C0]">
                through the right governed path.
              </span>
            </h1>
            <p className="mt-6 max-w-[560px] text-sm leading-[1.7] text-white/90 sm:text-base">
              Use Report a Concern for suspicious, unsafe, abusive,
              impersonation, marketplace-integrity or other supported concerns
              shown in the reporting flow. ZoikoRum helps you provide the
              relevant context and route the issue to the appropriate process
              without treating a report as proof that wrongdoing occurred.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link
                href="#"
                className="inline-flex items-center gap-3 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#14181C] transition-opacity hover:opacity-90"
              >
                Report a Concern
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#"
                className="text-sm font-semibold text-white transition-opacity hover:opacity-80"
              >
                See what this route covers
              </Link>
            </div>
          </div>

          {/* Right column: decision card */}
          <div className="w-full rounded-[24px] bg-[#F4F1EA] p-5 text-[#14181C] shadow-2xl sm:p-6 lg:justify-self-end">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold">Which path fits?</h2>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B6F73]">
                Choose what happened
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-stretch sm:gap-0">
              {/* Start node */}
              <div className="flex shrink-0 items-center">
                <div className="w-fit rounded-xl bg-[#14181C] px-4 py-3.5 text-white">
                  <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#9ED6CF]">
                    Start
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-tight">
                    What
                    <br className="hidden sm:block" /> happened?
                  </p>
                </div>
              </div>

              {/* Connectors (desktop/tablet only) */}
              <svg
                className="hidden shrink-0 sm:block"
                width={CONN_W}
                height={TOTAL_H}
                viewBox={`0 0 ${CONN_W} ${TOTAL_H}`}
                fill="none"
                aria-hidden="true"
              >
                {PATHS.map((path, i) =>
                  path.active ? null : (
                    <path
                      key={path.title}
                      d={curve(centerY(i))}
                      stroke="#CFC9BA"
                      strokeWidth="1"
                      strokeDasharray="3 4"
                    />
                  ),
                )}
                {PATHS.map((path, i) =>
                  path.active ? (
                    <path
                      key={path.title}
                      d={curve(centerY(i))}
                      stroke="#0B5E55"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  ) : null,
                )}
              </svg>

              {/* Options */}
              <ul className="flex min-w-0 flex-1 flex-col" style={{ gap: GAP }}>
                {PATHS.map((path) => (
                  <li
                    key={path.title}
                    style={{ height: ITEM_H }}
                    className={`flex items-center gap-3 rounded-xl bg-white px-3 ${
                      path.active
                        ? "border-2 border-[#0B5E55]"
                        : "border border-[#E6E2D6]"
                    }`}
                  >
                    <span
                      className="block h-7 w-7 shrink-0 rounded-md bg-[#DCD5C7]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold leading-tight">
                        {path.title}
                      </p>
                      <p className="mt-0.5 truncate text-[10px] text-[#6B6F73]">
                        {path.sub}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[260px] text-[11px] leading-relaxed text-[#4B5256]">
                <strong className="font-semibold text-[#14181C]">
                  Report a Concern
                </strong>{" "}
                — Plain-language categories, minimum safe context — a report
                isn&apos;t proof of wrongdoing.
              </p>
              <Link
                href="#"
                className="inline-flex w-fit shrink-0 rounded-lg bg-[#14181C] px-5 py-3 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                Start a report
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
