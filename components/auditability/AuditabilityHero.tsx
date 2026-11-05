import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const HEADLINE = [
  [{ text: "Trace important", accent: false }],
  [{ text: "actions back to", accent: false }],
  [
    { text: "their ", accent: false },
    { text: "source,", accent: true },
  ],
  [{ text: "context and", accent: true }],
  [{ text: "authority.", accent: true }],
] as const;

const STEPS = [
  {
    title: "Source domain",
    description: "Where did this fact or event originate?",
    active: false,
  },
  {
    title: "Object / version",
    description: "Which exact contract, SOW, policy or profile?",
    active: false,
  },
  {
    title: "Actor",
    description: "Who or what performed the action?",
    active: true,
  },
  {
    title: "Action / change",
    description: "What happened or changed?",
    active: false,
  },
  {
    title: "Time / currentness",
    description: "When, effective when, current as of?",
    active: false,
  },
  {
    title: "Result / reference",
    description: "What source state followed?",
    active: false,
  },
] as const;

const ACTIONS = [
  {
    label: "Explore how traceability works",
    href: "/auditability/traceability",
    primary: true,
  },
  {
    label: "Records & Exports",
    href: "/auditability/records-exports",
    primary: false,
  },
] as const;

export default function AuditabilityHero() {
  return (
    <section className="w-full overflow-x-hidden bg-[#f4f2ec] px-6 py-8 text-[#14201f] sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-[#0f5c4d]" />
          <p className="font-mono text-sm uppercase tracking-[0.12em] text-[#0f5c4d]">
            Governance · Auditability
          </p>
        </div>

        <div className="mt-6 grid items-start gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
          {/* Left column */}
          <div>
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[64px]">
              {HEADLINE.map((line, i) => (
                <span key={i} className="block">
                  {line.map((part) => (
                    <span
                      key={part.text}
                      className={part.accent ? "text-[#0f5c4d]" : ""}
                    >
                      {part.text}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <p className="mt-8 max-w-[520px] text-base leading-7 text-[#3c4846]">
              ZoikoRum is designed so material engagement and governance actions
              can remain connected to durable source records showing what
              happened, when, and the relevant actor, authority or policy
              context where supported.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {ACTIONS.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className={
                    action.primary
                      ? "inline-flex items-center gap-2 rounded-lg bg-[#0f5c4d] px-5 py-3 text-sm font-medium text-white"
                      : "inline-flex items-center gap-2 rounded-lg border border-[#d9d6cd] bg-white px-5 py-3 text-sm font-medium text-[#14201f]"
                  }
                >
                  {action.label}
                  {action.primary && (
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </Link>
              ))}
            </div>

            <div className="mt-12 max-w-[520px] border-t border-[#d9d6cd] pt-5">
              <p className="text-sm leading-6 text-[#5d6866]">
                Coverage, visibility, retention and exportability depend on
                source, permissions and applicable context.
              </p>
            </div>
          </div>

          {/* Right column */}
          <div className="relative mx-auto w-full max-w-[560px] pb-24 lg:max-w-none lg:pb-0">
            <div className="relative ml-auto h-[420px] w-full overflow-hidden rounded-3xl sm:h-[500px] lg:h-[620px] lg:w-[78%]">
              <Image
                src="/images/audit/1.png"
                alt="Professional working at a desk with multiple monitors"
                fill
                sizes="(min-width: 1024px) 35vw, 90vw"
                className="object-cover"
                priority
              />

              <div className="absolute bottom-6 right-4 rounded-xl bg-white px-4 py-3 shadow-lg">
                <p className="font-mono text-sm uppercase tracking-[0.08em] text-[#5d6866]">
                  Version lineage
                </p>
                <p className="mt-1 font-mono text-sm text-[#14201f]">
                  v1 → v2 →{" "}
                  <span className="font-semibold text-[#0f5c4d]">
                    v3 current
                  </span>
                </p>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 w-[88%] max-w-[360px] rounded-2xl border border-[#e7e4db] bg-white p-5 shadow-xl sm:w-[70%] lg:bottom-[-24px] lg:left-[-8%] lg:w-[58%]">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-semibold">Evidence chain</h2>
                <span className="font-mono text-sm uppercase tracking-[0.08em] text-[#8a928f]">
                  Abstract example
                </span>
              </div>

              <ol className="mt-4 space-y-1">
                {STEPS.map((step, index) => (
                  <li
                    key={step.title}
                    className={
                      step.active
                        ? "relative -mx-2 flex items-start gap-3 rounded-lg bg-[#dde9e4] px-2 py-2"
                        : "relative -mx-2 flex items-start gap-3 px-2 py-2"
                    }
                  >
                    <span
                      className={
                        step.active
                          ? "flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0f5c4d] text-sm text-white"
                          : "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#cfd3cf] bg-white text-sm text-[#5d6866]"
                      }
                    >
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium leading-5">
                        {step.title}
                      </p>
                      <p className="text-sm leading-5 text-[#5d6866]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-4 rounded-lg bg-[#0e1a1a] px-4 py-3 font-mono text-sm uppercase">
                <p className="text-[#8a928f]">Rule</p>
                <p className="text-[#4fd1a5]">
                  Identity does not prove authority.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
