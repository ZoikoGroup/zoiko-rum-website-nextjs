import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function IntegrationHero() {
  return (
    <section className="w-full overflow-hidden bg-[#F7F5F0] font-sans text-[#14201C]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-12 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-[44px] lg:py-[50px]">
        {/* Left: copy */}
        <div>
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#0B5E55]">
            <span className="block h-px w-6 bg-[#0B5E55]" />
            Developers · Integration Guides
          </p>

          <h1 className="mt-6 max-w-[620px] text-[44px] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[60px] lg:text-[72px]">
            Build integrations from{" "}
            <span className="text-[#0B5E55]">governed patterns.</span>
          </h1>

          <p className="mt-6 max-w-[560px] text-base leading-relaxed text-[#2B3833] sm:text-lg">
            Use source-approved implementation guides to understand architecture
            context, prerequisites, sequences and handoffs, then follow the
            canonical API, Webhooks, Security and Status sources for exact
            production truth.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="#"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B5E55] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Browse Integration Guides
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#"
              className="inline-flex items-center rounded-lg border border-[#E4E0D6] bg-white px-5 py-3 text-sm font-semibold transition-colors hover:bg-[#FBFAF7]"
            >
              Explore API Documentation
            </Link>
          </div>

          <Link
            href="#"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-80"
          >
            Check API Status
            <ArrowRight
              className="h-3.5 w-3.5 text-[#0B5E55]"
              aria-hidden="true"
            />
          </Link>

          <p className="mt-8 flex max-w-[560px] items-start gap-3 rounded-xl border border-[#CFE3DC] bg-[#E3F0EB] px-4 py-3 text-sm leading-snug text-[#2B3833]">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5E55]"
              aria-hidden="true"
            />
            Guides are source-governed. They do not create compatibility,
            credentials, entitlements or production guarantees.
          </p>
        </div>

        {/* Right: collage */}
        <div className="relative mx-auto grid w-full max-w-[560px] grid-cols-2 gap-4 lg:max-w-none">
          {/* Large left photo */}
          {/* Large left photo */}
          <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_20px_40px_-20px_rgba(20,32,28,0.35)] sm:col-span-1 sm:row-span-2 sm:aspect-auto sm:min-h-[340px] lg:h-[330px] lg:min-h-0 lg:self-center">
            <Image
              src="/images/int/1.png"
              alt="Developers collaborating around a table in a studio office"
              fill
              sizes="(min-width: 1024px) 24vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Top right photo */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_20px_40px_-20px_rgba(20,32,28,0.35)] sm:aspect-[5/4]">
            <Image
              src="/images/int/2.png"
              alt="Colleagues reviewing work on a laptop"
              fill
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          {/* Bottom right photo */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_20px_40px_-20px_rgba(20,32,28,0.35)] sm:aspect-[5/4]">
            <Image
              src="/images/int/3.png"
              alt="Team working at laptops around a long table"
              fill
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          {/* Floating chip */}
          <div className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-[18%] -translate-y-[10%] rounded-lg bg-[#14201C] px-3.5 py-2.5 text-white shadow-lg sm:block">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5FD0C0]">
              Governed pattern
            </p>
            <p className="mt-0.5 text-sm font-medium">Intent → readiness</p>
          </div>
        </div>
      </div>
    </section>
  );
}
