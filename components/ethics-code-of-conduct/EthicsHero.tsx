import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const HEADLINES = [
  {
    index: "01",
    lines: [
      [
        { text: "Clear ", accent: false },
        { text: "standards.", accent: true },
      ],
    ],
  },
  {
    index: "02",
    lines: [
      [{ text: "Accountable", accent: false }],
      [{ text: "actions.", accent: true }],
    ],
  },
  {
    index: "03",
    lines: [
      [
        { text: "Fair ", accent: false },
        { text: "process.", accent: true },
      ],
    ],
  },
] as const;

const IMAGES = [
  {
    src: "/images/ethics/1.png",
    alt: "Person typing on a keyboard beside a notebook and tablet",
  },
  {
    src: "/images/ethics/2.png",
    alt: "Person working on a laptop in a blue booth",
  },
  {
    src: "/images/ethics/3.png",
    alt: "Two people in conversation at a table",
  },
] as const;

const BADGES = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Trust Framework", href: "/trust-framework" },
  { label: "AI Transparency", href: "/ai-transparency" },
] as const;

const ACTIONS = [
  {
    label: "Read the principles",
    href: "/ethics/principles",
    primary: true,
  },
  {
    label: "Report a Concern",
    href: "/ethics/report",
    primary: false,
  },
] as const;

export default function EthicsHero() {
  return (
    <section className="w-full overflow-x-hidden bg-[#f4f2ec] px-6 py-8 sm:py-16 text-[#14201f] sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-[#0f5c4d]" />
          <p className="font-mono text-sm uppercase tracking-[0.12em] text-[#0f5c4d]">
            Governance · Ethics &amp; Code of Conduct
          </p>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
          {/* Left column */}
          <div className="relative">
            <ul className="divide-y divide-[#d9d6cd] border-b border-[#d9d6cd]">
              {HEADLINES.map((item) => (
                <li key={item.index} className="relative py-6 pl-0 sm:py-8">
                  <span className="absolute left-0 top-6 font-mono text-sm text-[#0f5c4d]">
                    {item.index}
                  </span>
                  <h2 className="pt-5 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
                    {item.lines.map((line, i) => (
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
                  </h2>
                </li>
              ))}
            </ul>

            <div className="mt-10 max-w-[560px]">
              <p className="text-base leading-7 text-[#3c4846]">
                ZoikoRum is designed to make important marketplace actions
                understandable and attributable. This page explains the approved
                principles that guide conduct, shows where binding rules come
                from, and routes concerns to the process that owns the outcome.
              </p>
              <p className="mt-5 text-sm leading-6 text-[#5d6866]">
                Independent professionals and firms provide the underlying
                services; professional duties and legal obligations can vary by
                role, engagement and jurisdiction.
              </p>
            </div>
          </div>

          {/* Right column: collage */}
          <div className="relative mx-auto h-[520px] w-full max-w-[560px] sm:h-[600px] lg:h-[640px] lg:max-w-none">
            <div className="absolute right-0 top-0 h-[34%] w-[88%] overflow-hidden rounded-3xl">
              <Image
                src={IMAGES[0].src}
                alt={IMAGES[0].alt}
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>

            <div className="absolute right-0 top-[27%] h-[44%] w-[96%] overflow-hidden rounded-3xl border-4 border-[#14201f] bg-[#102a8a]">
              <Image
                src={IMAGES[1].src}
                alt={IMAGES[1].alt}
                fill
                sizes="(min-width: 1024px) 40vw, 95vw"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-full border border-[#d9d6cd] bg-white px-3 py-1.5 text-sm text-[#14201f]">
                Authority, mandate and accountability
              </span>
            </div>

            <div className="absolute bottom-0 right-0 h-[46%] w-[82%] overflow-hidden rounded-3xl bg-white shadow-xl">
              <Image
                src={IMAGES[2].src}
                alt={IMAGES[2].alt}
                fill
                sizes="(min-width: 1024px) 35vw, 80vw"
                className="object-cover"
              />

              <div className="absolute inset-x-0 top-[48%] flex flex-wrap items-center gap-3 px-4">
                {ACTIONS.map((action) => (
                  <Link
                    key={action.label}
                    href={action.href}
                    className={
                      action.primary
                        ? "inline-flex items-center gap-2 rounded-lg bg-[#0f5c4d] px-5 py-3 text-sm font-medium text-white"
                        : "inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-[#14201f]"
                    }
                  >
                    {action.label}
                    {action.primary && (
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </Link>
                ))}
              </div>

              <div className="absolute inset-x-0 bottom-3 flex flex-wrap items-center gap-2 px-4">
                {BADGES.map((badge) => (
                  <Link
                    key={badge.label}
                    href={badge.href}
                    className="rounded-full border border-white/70 bg-white/50 px-3 py-1.5 text-sm text-[#14201f] backdrop-blur"
                  >
                    {badge.label}
                  </Link>
                ))}
                <span className="rounded-full border border-[#d9d6cd] bg-white px-3 py-1.5 text-sm text-[#14201f]">
                  A concern is not a finding
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
