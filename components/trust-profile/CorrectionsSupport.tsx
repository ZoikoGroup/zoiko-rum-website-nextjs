import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionKicker from "./SectionKicker";

const STATES = [
  {
    title: "No signals yet",
    body: "Never “untrusted”. Explains that no current public signals are available and routes the owner to Verification.",
  },
  {
    title: "Mixed current + stale",
    body: "Each state is shown independently; the summary never implies all trust is current.",
  },
  {
    title: "Source unavailable",
    body: "Fails closed — a neutral unavailable state, no positive claim.",
  },
  {
    title: "Correction pending",
    body: "Public truth stays authoritative until corrected; you see the state privately.",
  },
  {
    title: "Relationship conflict",
    body: "Inferred firm/person links are suppressed and routed to support.",
  },
  {
    title: "Unsupported jurisdiction",
    body: "Eligibility is never extrapolated; the limitation is shown.",
  },
  {
    title: "Superseded record",
    body: "Rebuilt from the current source — no orphan positive badge.",
  },
] as const;

export default function CorrectionsSupport() {
  return (
    <section id="corrections" className="w-full px-4 pt-[72px] sm:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-16">
        <div className="max-w-[737px]">
          <SectionKicker label="Corrections, edge states & support" className="mb-5" />
          <h2 className="text-[32px] font-semibold leading-[1.04] tracking-[-0.035em] text-[#141A21] sm:text-[44px] lg:text-[54px] lg:leading-[56.16px]">
            Honest in every state —
            <br />
            <span className="text-[#0A6660]">including empty ones.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STATES.map((state) => (
            <article
              key={state.title}
              className="rounded-[18px] border border-[#E2DDD3] bg-white px-[18px] py-[17px]"
            >
              <h3 className="text-[16px] font-semibold text-[#141A21]">{state.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-[20.25px] text-[#2A313A]">{state.body}</p>
            </article>
          ))}

          <article className="rounded-[18px] border border-[#141A21] bg-[#141A21] px-[18px] py-[17px]">
            <h3 className="text-[16px] font-semibold text-white">Something’s wrong?</h3>
            <p className="mt-1.5 text-[13.5px] leading-[20.25px] text-[#8B929A]">
              Request a factual correction against the source record.
            </p>
            <Link
              href="#"
              className="mt-3 inline-flex items-center gap-2 text-[15px] font-semibold text-white"
            >
              Request correction
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
