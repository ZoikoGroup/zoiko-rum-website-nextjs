import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow, IMG, SectionHeading, sectionX } from "./shared";

const DESTINATIONS = [
  {
    title: "API Documentation",
    body: "Read the source-controlled technical contract details published for ZoikoRum integrations.",
    wont: "Won’t imply: unverified endpoints, schemas, auth, limits or versions.",
    cta: "Explore API Documentation",
    href: "/api-documentation",
    img: `${IMG}/destination-api-documentation.webp`,
    alt: "A developer typing on a laptop at a wooden table",
  },
  {
    title: "Webhooks",
    body: "Explore approved event-driven integration documentation and delivery/security semantics.",
    wont: "Won’t imply: an event catalog, retry guarantees or signatures not established by source.",
    cta: "Explore Webhooks",
    href: "/developers/webhooks",
    img: `${IMG}/destination-webhooks.webp`,
    alt: "A laptop and mouse on a dark wooden desk beside a white chair",
  },
  {
    title: "Integration Guides",
    body: "Follow source-approved patterns and prerequisites for connecting systems to ZoikoRum.",
    wont: "Won’t imply: support for a specific ERP/CRM unless sourced.",
    cta: "Browse Integration Guides",
    href: "/developers/guides",
    img: `${IMG}/destination-integration-guides.webp`,
    alt: "Two people working together at a laptop outdoors",
  },
  {
    title: "API Status",
    body: "Check the authoritative operational state of developer-facing API services.",
    wont: "Won’t imply: static uptime, SLA or incident state on this page.",
    cta: "Check API Status",
    href: "/developers/status",
    img: `${IMG}/destination-api-status.webp`,
    alt: "A bright open office with a long meeting table",
  },
] as const;

export default function DestinationsSection() {
  return (
    <section
      id="destinations"
      className="scroll-mt-24 border-y border-[#E7E4DA] bg-white py-20 lg:py-32"
    >
      <div className={sectionX}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Developer destinations</Eyebrow>
            <SectionHeading
              lead={
                <>
                  Four sources,
                  <br />
                </>
              }
              accent="four distinct jobs."
            />
          </div>
          <p className="max-w-[400px] text-base leading-6 text-[#4B5650]">
            Each destination owns its own truth. The Overview routes — it never
            restates endpoints, events or health.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DESTINATIONS.map((d, i) => (
            <li
              key={d.title}
              className="relative flex flex-col overflow-hidden rounded-3xl border border-[#12181D]/[0.07] bg-white"
            >
              <span className="absolute left-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1419]/70 font-mono text-xs text-white backdrop-blur-[6px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative h-44 bg-[#E9DFCF]">
                <Image
                  src={d.img}
                  alt={d.alt}
                  fill
                  sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="text-lg font-semibold text-[#0F6B5E]">
                  {d.title}
                </h3>
                <p className="text-sm leading-5 text-[#2B3338]">{d.body}</p>
                <p className="rounded-lg bg-[#F5E8D2] px-2 py-1.5 text-xs leading-4 text-[#4A3510]">
                  {d.wont}
                </p>
                <Link
                  href={d.href}
                  className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-[#0F6B5E] hover:underline"
                >
                  {d.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
