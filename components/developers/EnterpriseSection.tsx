import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow, IMG, SectionHeading, sectionX } from "./shared";

// No design was supplied for this section; it follows the page's card style
// and uses the three city images provided in the developer-overview folder.
const CARDS = [
  {
    tag: "Access",
    title: "Organization-specific access",
    body: "Environments, credentials and entitlements are provisioned per organization — never granted by this page.",
    cta: "Explore Enterprise",
    href: "/enterprises",
    img: `${IMG}/enterprise-towers.webp`,
    alt: "City towers lit at dusk",
  },
  {
    tag: "Review",
    title: "Security & procurement review",
    body: "Security, data-protection and procurement teams review the same authoritative sources your engineers use.",
    cta: "Security Overview",
    href: "/security-overview",
    img: `${IMG}/enterprise-bridge.webp`,
    alt: "A lit lift bridge over a river at night",
  },
  {
    tag: "Scope",
    title: "Scoped with ZoikoRum",
    body: "Integration scope, timelines and support are agreed with ZoikoRum rather than assumed from public pages.",
    cta: "Request a Demo",
    href: "/request-demo",
    img: `${IMG}/enterprise-clock-tower.webp`,
    alt: "A clock tower lit against an evening sky",
  },
] as const;

export default function EnterpriseSection() {
  return (
    <section id="enterprise" className="scroll-mt-24 bg-[#F6F4EE] py-20 lg:py-28">
      <div className={sectionX}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Enterprise integration</Eyebrow>
            <SectionHeading
              lead={
                <>
                  Enterprise access is
                  <br className="hidden sm:block" />
                </>
              }
              accent="agreed, not assumed."
            />
          </div>
          <p className="max-w-[400px] text-base leading-6 text-[#4B5650]">
            Public developer content explains the shape of an integration.
            Organization-specific access always comes through Enterprise.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-3 md:grid-cols-3">
          {CARDS.map((c) => (
            <li
              key={c.title}
              className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl"
            >
              <Image
                src={c.img}
                alt={c.alt}
                fill
                sizes="(min-width:768px) 33vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1419] via-[#0B1419]/70 to-transparent"
              />
              <div className="relative p-6 text-white">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9ED6CF]">
                  {c.tag}
                </p>
                <h3 className="mt-2 text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/80">{c.body}</p>
                <Link
                  href={c.href}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                >
                  {c.cta}
                  <ArrowRight className="h-4 w-4 text-[#5EEAD4]" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
