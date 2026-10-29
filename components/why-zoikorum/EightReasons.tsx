import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CARDS = [
  {
    n: "01",
    title: "Discovery connected to engagement",
    text: "Move from finding expertise into a structured professional engagement without losing the context that made the match relevant.",
    link: "How ZoikoRum Works",
    src: "/images/why/3.png",
    alt: "Two colleagues talking at a table with laptops",
    grid: "sm:col-span-2 lg:col-span-5 lg:row-span-2",
    large: true,
  },
  {
    n: "02",
    title: "Trust signals you can interpret",
    text: "See what kind of trust information is available and what it actually means, rather than relying on one unexplained badge.",
    link: "Trust Framework",
    src: "/images/why/4.png",
    alt: "Person working at a desk in a green office",
    grid: "lg:col-span-4",
    large: false,
  },
  {
    n: "03",
    title: "Scope that stays clear",
    text: "Keep scope, milestones, changes and acceptance connected to the active engagement record.",
    link: "Contracts",
    src: "/images/why/5.png",
    alt: "Hands working over documents and a laptop",
    grid: "lg:col-span-3",
    large: false,
  },
  {
    n: "04",
    title: "Authority you can see",
    text: "Make approvals and accountable actors explicit where the engagement requires them.",
    link: "Approvals",
    src: "/images/why/6.png",
    alt: "Professional at a desk in a blue office",
    grid: "lg:col-span-3",
    large: false,
  },
  {
    n: "05",
    title: "Payment state in context",
    text: "Where supported, connect funding and release state to milestones, approvals, holds and disputes.",
    link: "Payment Protection",
    src: "/images/why/7.png",
    alt: "Hands holding a cup next to a laptop",
    grid: "lg:col-span-4",
    large: false,
  },
  {
    n: "06",
    title: "Records that preserve context",
    text: "Retain relevant versions, decisions and actions instead of reconstructing them from disconnected tools.",
    link: "Records & Exports",
    src: "/images/why/8.png",
    alt: "Person working under a large tree outdoors",
    grid: "lg:col-span-4",
    large: false,
  },
  {
    n: "07",
    title: "Enterprise governance when needed",
    text: "Support organizational approval and evidence needs without turning the marketplace into a closed procurement portal.",
    link: "Enterprise",
    src: "/images/why/9.png",
    alt: "Team members collaborating in an office",
    grid: "lg:col-span-4",
    large: false,
  },
  {
    n: "08",
    title: "A professional operating model",
    text: "Give professionals and firms clearer scope, trust context and commercial state around serious work.",
    link: "Become a Professional",
    src: "/images/why/10.png",
    alt: "Professional working on a laptop in a bright office",
    grid: "lg:col-span-4",
    large: false,
  },
] as const;

export default function EightReasons() {
  return (
    <section className="w-full bg-[#F7F5F0] font-sans text-[#14201C]">
      <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:px-[44px] lg:py-[50px]">
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#0B5E55] sm:text-sm">
          <span className="block h-px w-6 bg-[#0B5E55]" />
          Eight reasons to choose ZoikoRum
        </p>

        <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-[640px] text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[48px] lg:text-[54px]">
            One marketplace.{" "}
            <span className="text-[#0B5E55]">One governed engagement.</span>
          </h2>
          <p className="max-w-[320px] text-base leading-relaxed text-[#4B5650]">
            Structural differences in how work moves — not unverifiable
            superlatives.
          </p>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[240px]">
          {CARDS.map((c) => (
            <li
              key={c.n}
              className={`relative min-h-[240px] overflow-hidden rounded-2xl text-white lg:min-h-0 ${c.grid}`}
            >
              <Image
                src={c.src}
                alt={c.alt}
                fill
                sizes={
                  c.large
                    ? "(min-width: 1024px) 42vw, 100vw"
                    : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                }
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0E1B24]/95 via-[#0E1B24]/60 to-[#0E1B24]/10"
                aria-hidden="true"
              />
              <div className="absolute inset-x-5 bottom-5">
                <p className="font-mono text-xs text-[#5FD0C0]">{c.n}</p>
                <h3
                  className={`mt-1 font-semibold leading-tight ${
                    c.large ? "text-2xl" : "text-lg"
                  }`}
                >
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-snug text-white/80">
                  {c.text}
                </p>
                <Link
                  href="#"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-80"
                >
                  {c.link}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
