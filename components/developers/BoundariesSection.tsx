import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow, IMG, SectionHeading, sectionX } from "./shared";

const SPLIT = [
  {
    tag: "Machine access",
    title: "What an integration can do",
    body: "Call published contracts and react to approved events — within least-privilege identity and access boundaries.",
    img: `${IMG}/boundary-machine-access.webp`,
    alt: "A laptop on a dark wooden desk beside a white chair",
  },
  {
    tag: "Governed decisions",
    title: "What stays human & source-owned",
    body: "Contract approvals, payment releases, verification and dispute outcomes remain governed by their authoritative workflows.",
    img: `${IMG}/boundary-human-decisions.webp`,
    alt: "A man reviewing work on a laptop at a table in a blue room",
  },
] as const;

const LINKS = [
  {
    title: "Security Overview",
    body: "Platform security architecture and evidence routes.",
    href: "/security-overview",
    img: `${IMG}/security-overview.webp`,
    alt: "A grand hall with arched windows and chandeliers",
  },
  {
    title: "Data Protection",
    body: "Minimization, access and retention of integration data.",
    href: "/data-protection",
    img: `${IMG}/data-protection.webp`,
    alt: "A dark armchair and framed portraits against a marble wall",
  },
  {
    title: "Privacy Center",
    body: "Notices, rights and privacy routes.",
    href: "/privacy-center",
    img: `${IMG}/privacy-center.webp`,
    alt: "Two people talking in a bright lounge",
  },
  {
    title: "Responsible Disclosure",
    body: "Report vulnerabilities — no exploit details in general forms.",
    href: "/responsible-disclosure",
    img: `${IMG}/responsible-disclosure.webp`,
    alt: "A person typing on a laptop at a wooden table",
  },
] as const;

export default function BoundariesSection() {
  return (
    <section
      id="boundaries"
      className="scroll-mt-24 border-y border-[#E7E4DA] bg-white py-20 lg:py-32"
    >
      <div className={sectionX}>
        <Eyebrow>Security &amp; data boundaries</Eyebrow>
        <SectionHeading
          lead={
            <>
              Technical access is
              <br />
            </>
          }
          accent="not business authority."
        />

        <div className="mt-14 grid grid-cols-1 items-center gap-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          {SPLIT.map((card, i) => (
            <div key={card.title} className="contents">
              {i === 1 && (
                <span
                  aria-label="is not the same as"
                  className="text-center text-3xl font-light text-[#6B7280]"
                >
                  ≠
                </span>
              )}
              <article className="relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-3xl">
                <Image
                  src={card.img}
                  alt={card.alt}
                  fill
                  sizes="(min-width:1024px) 45vw, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1419]/95 via-[#0B1419]/45 to-[#0B1419]/10"
                />
                <div className="relative p-6 text-white">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9ED6CF]">
                    {card.tag}
                  </p>
                  <h3 className="mt-3 text-[22px] font-semibold">
                    {card.title}
                  </h3>
                  <p className="mt-3 max-w-[540px] text-sm leading-6 text-white/85">
                    {card.body}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>

        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {LINKS.map((l) => (
            <li
              key={l.title}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#12181D]/[0.07] bg-white"
            >
              <div className="relative h-[150px]">
                <Image
                  src={l.img}
                  alt={l.alt}
                  fill
                  sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-semibold text-[#12181D]">
                  {l.title}
                </h3>
                <p className="mt-2 text-sm leading-5 text-[#2B3338]">{l.body}</p>
                <Link
                  href={l.href}
                  className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-[#12181D] hover:underline"
                >
                  {l.title}
                  <ArrowRight className="h-4 w-4 text-[#0F6B5E]" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
