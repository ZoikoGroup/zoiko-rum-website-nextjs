import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow, SectionHeading, sectionX } from "@/components/developers/shared";
import { API_IMG } from "./shared";

const LINKS = [
  {
    title: "Webhooks",
    body: "Event-driven contracts and delivery semantics.",
    cta: "Explore Webhooks",
    href: "/developers/webhooks",
    img: "events-workspace.webp",
    alt: "A laptop on a dark wooden desk beside a white chair",
  },
  {
    title: "Integration Guides",
    body: "Implementation patterns and prerequisites.",
    cta: "Explore Integration Guides",
    href: "/developers/guides",
    img: "linked-integration-guides.webp",
    alt: "Two people working at laptops at an outdoor table",
  },
  {
    title: "API Status",
    body: "Live developer-facing operational state.",
    cta: "Check API Status",
    href: "/developers/status",
    img: "linked-api-status.webp",
    alt: "A bright open office with a long meeting table",
  },
  {
    title: "Security & Privacy",
    body: "Machine access, data handling and disclosure.",
    cta: "Security Overview",
    href: "/security-overview",
    img: "linked-security-privacy.webp",
    alt: "A dark armchair and framed portraits against a marble wall",
  },
] as const;

export default function LinkedSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className={sectionX}>
        <Eyebrow>Cross-destination handoffs</Eyebrow>
        <SectionHeading lead="Linked —" accent="never duplicated." />

        <ul className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {LINKS.map((l) => (
            <li key={l.title}>
              <Link
                href={l.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#12181D]/[0.07] bg-white transition-shadow hover:shadow-lg"
              >
                <div className="relative h-44">
                  <Image
                    src={`${API_IMG}/${l.img}`}
                    alt={l.alt}
                    fill
                    sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1419]/70 text-white backdrop-blur-[6px]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <h3 className="text-lg font-semibold text-[#0F6B5E]">{l.title}</h3>
                  <p className="text-sm leading-5 text-[#2B3338]">{l.body}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#0F6B5E] group-hover:underline">
                    {l.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
