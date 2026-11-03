import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

const TILES = [
  {
    label: "Platform engineering",
    src: "/images/careers/2.png",
    alt: "Engineer working at a desk with monitors",
  },
  {
    label: "Product & design",
    src: "/images/careers/3.png",
    alt: "Colleagues working at an outdoor table",
  },
  {
    label: "Collaboration",
    src: "/images/careers/4.png",
    alt: "Team coding together on laptops",
  },
  {
    label: "Trust tooling",
    src: "/images/careers/5.png",
    alt: "Person typing on a laptop at a wooden desk",
  },
  {
    label: "Global by design",
    src: "/images/careers/6.png",
    alt: "Bright office with floor-to-ceiling windows",
  },
  {
    label: "Discovery",
    src: "/images/careers/7.png",
    alt: "Person working at a desk in a warm office",
  },
  {
    label: "Contracts & records",
    src: "/images/careers/8.png",
    alt: "Hands working over documents on a striped rug",
  },
  {
    label: "Engagements",
    src: "/images/careers/9.png",
    alt: "Laptop and tea on a wooden table seen from above",
  },
] as const;

export default function CareersHero() {
  return (
    <section className="w-full bg-[#F7F5F0] font-sans text-[#14201C]">
      <div className="mx-auto max-w-[1440px] px-6 py-10 sm:px-10 lg:px-[44px]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
          <div className="flex flex-col justify-center">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#0B5E55] sm:text-sm">
              <span className="block h-px w-6 bg-[#0B5E55]" />
              Company · Careers
            </p>

            <h1 className="mt-5 text-[44px] font-bold leading-[1.02] tracking-[-0.045em] sm:text-[56px] lg:text-[75px]">
              Build the infrastructure behind{" "}
              <span className="text-[#0B5E55]">
                more accountable professional services.
              </span>
            </h1>

            <p className="mt-6 max-w-[560px] text-base leading-[1.7] text-[#4B5650]">
              Explore verified current opportunities to help build ZoikoRum.
              Role availability, employer, location, work mode and application
              details are published only from approved hiring sources.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="#"
                className="inline-flex items-center gap-3 rounded-lg bg-[#0B5E55] px-6 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90"
              >
                View current roles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#"
                className="inline-flex items-center rounded-lg border border-[#DAD6CA] bg-white px-6 py-3.5 text-base font-semibold transition-colors hover:bg-[#F0EEE7]"
              >
                About Zoikorum
              </Link>
            </div>

            <p className="mt-5 flex w-fit items-center gap-2 rounded-full border border-[#CFE3DF] bg-[#E3F1EE] px-4 py-2 text-sm text-[#2F4A44]">
              <ShieldCheck
                className="h-4 w-4 text-[#0B5E55]"
                aria-hidden="true"
              />
              Only official, current roles and approved application destinations
              are published here.
            </p>
          </div>

          <div className="relative min-h-[380px] rounded-xl overflow-hidden">
            <Image
              src="/images/careers/1.png"
              alt="Man in a blue shirt working at a laptop in a bright open office"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {TILES.map((t) => (
            <li
              key={t.label}
              className="relative h-[140px] overflow-hidden rounded-[20px] sm:h-[180px]"
            >
              <Image
                src={t.src}
                alt={t.alt}
                fill
                sizes="(min-width: 1024px) 22vw, 50vw"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-medium shadow-sm sm:text-sm">
                {t.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
