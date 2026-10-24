import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const TILES = [
  {
    tag: "AGREEMENT",
    title: "Contract / SOW",
    src: "/images/dis/1.png",
    alt: "Two people shaking hands over a table",
    position: "lg:col-start-1 lg:row-start-1 lg:-rotate-[1.5deg]",
    highlight: false,
  },
  {
    tag: "SCOPE",
    title: "Milestone 2",
    src: "/images/dis/2.png",
    alt: "Hands reviewing documents on a red desk",
    position: "lg:col-start-2 lg:row-start-1 lg:rotate-[1deg]",
    highlight: false,
  },
  {
    tag: "DELIVERY",
    title: "Submitted evidence",
    src: "/images/dis/3.png",
    alt: "Handshake between two colleagues",
    position: "lg:col-start-3 lg:row-start-1 lg:-rotate-[1deg]",
    highlight: false,
  },
  {
    tag: "ACCEPTANCE",
    title: "Acceptance decision",
    src: "/images/dis/4.png",
    alt: "Woman smiling during a video call at her desk",
    position: "lg:col-start-1 lg:row-start-2 lg:rotate-[1deg]",
    highlight: true,
  },
  {
    tag: "CHANGE",
    title: "Change order",
    src: "/images/dis/5.png",
    alt: "Man working on a laptop in a bright office",
    position: "lg:col-start-3 lg:row-start-2 lg:-rotate-[1deg]",
    highlight: false,
  },
  {
    tag: "MESSAGES",
    title: "Approved communications",
    src: "/images/dis/6.png",
    alt: "Smiling man with colleagues behind him",
    position: "lg:col-start-1 lg:row-start-3 lg:-rotate-[1deg]",
    highlight: false,
  },
  {
    tag: "PAYMENT",
    title: "Payment state",
    src: "/images/dis/7.png",
    alt: "Man smiling while working on a laptop outdoors",
    position: "lg:col-start-2 lg:row-start-3 lg:rotate-[1deg]",
    highlight: false,
  },
  {
    tag: "RECORDS",
    title: "Case history",
    src: "/images/dis/8.png",
    alt: "Woman smiling holding documents on a street",
    position: "lg:col-start-3 lg:row-start-3 lg:-rotate-[1deg]",
    highlight: false,
  },
] as const;

const CASE_ROWS = [
  { label: "EVIDENCE", value: "ACCEPTANCE DECISION · RETURNED", warn: false },
  { label: "OWNER", value: "ACCEPTANCE AUTHORITY", warn: false },
  { label: "VISIBILITY", value: "BOTH PARTIES", warn: false },
  { label: "NOT", value: "A FINDING OF FAULT", warn: true },
] as const;

export default function DisputeResolution() {
  return (
    <section className="w-full bg-[#F7F5F0] font-sans text-[#14201C]">
      <div className="mx-auto max-w-[1440px] px-6 py-10 sm:px-10 lg:px-[44px]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-12">
          <div>
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#0B5E55] sm:text-sm">
              <span className="block h-px w-6 bg-[#0B5E55]" />
              Trust &amp; safety · Dispute resolution
            </p>
            <h1 className="mt-5 text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[48px] lg:text-[54px]">
              When an engagement is contested,{" "}
              <span className="text-[#0B5E55]">
                keep the evidence and decisions connected.
              </span>
            </h1>
          </div>

          <div>
            <p className="text-base leading-[1.7] text-[#4B5650]">
              ZoikoRum connects disputes to the governing agreement, scope
              versions, delivery evidence, acceptance decisions and relevant
              payment state so authorized participants can follow a governed
              resolution path without turning an allegation into a public
              verdict.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="#"
                className="inline-flex items-center gap-3 rounded-lg bg-[#0B5E55] px-5 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90"
              >
                Manage an Existing Engagement
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#"
                className="inline-flex items-center rounded-lg border border-[#DAD6CA] bg-white px-5 py-3 text-base font-semibold transition-colors hover:bg-[#F0EEE7]"
              >
                How Dispute Resolution Works
              </Link>
            </div>
            <Link
              href="#"
              className="mt-5 inline-flex items-center gap-2 text-base font-semibold transition-opacity hover:opacity-70"
            >
              Explore Enterprise
              <ArrowRight
                className="h-4 w-4 text-[#0B5E55]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="mt-8 rounded-[28px] bg-[#1A2129] p-4 text-white sm:p-6">
          <div className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium">Case evidence board · example</p>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#7FD0C0]">
              Linked to source records — never rewritten
            </p>
          </div>

          <div className="relative mt-5">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-3 lg:gap-x-5 lg:gap-y-4">
              {TILES.map((tile) => (
                <li
                  key={tile.title}
                  className={`relative h-[180px] overflow-hidden rounded-xl border-2 shadow-lg lg:h-[170px] ${tile.position} ${
                    tile.highlight ? "border-[#4FB8A0]" : "border-white"
                  }`}
                >
                  <Image
                    src={tile.src}
                    alt={tile.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-4 bottom-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#9ED6CF]">
                      {tile.tag}
                    </p>
                    <p className="text-sm font-semibold sm:text-base">
                      {tile.title}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <article className="mt-4 rounded-xl max-h-50 bg-[#FBF8EF] p-5 text-[#14201C] shadow-2xl lg:absolute lg:left-1/2 lg:top-1/2 lg:mt-0 lg:w-[34%] lg:-translate-x-1/2 lg:-translate-y-1/2">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B6F73]">
                  Case · DM-····· (example)
                </p>
                <span className="rounded-full bg-[#FBEBD0] px-3 py-1 text-xs font-medium text-[#8A5A12]">
                  In review
                </span>
              </div>
              <h2 className="mt-3 text-lg font-semibold">
                Milestone 2 acceptance contested
              </h2>
              <dl className="mt-3">
                {CASE_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 border-t border-[#E6E2D6] py-2 font-mono text-[11px] uppercase tracking-[0.06em]"
                  >
                    <dt className="text-[#6B6F73]">{row.label}</dt>
                    <dd
                      className={row.warn ? "text-[#B8802A]" : "text-[#14201C]"}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>

          <p className="mt-6 text-sm font-medium">
            Neutral case language · Source-linked evidence · Permissioned
            visibility · Payment stays authoritative
          </p>
          <p className="mt-2 text-sm text-white/60">
            Available processes, mediation, timing, remedies and payment effects
            vary by engagement, program and jurisdiction.
          </p>
        </div>
      </div>
    </section>
  );
}
