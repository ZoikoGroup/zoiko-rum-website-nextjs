"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, TriangleAlert } from "lucide-react";
import { API_IMG } from "./shared";

const CONTRACT_MAP = [
  {
    title: "Resource",
    meta: "Registry group",
    note: "Groups operations the API Contract Registry publishes — never invented groupings.",
  },
  {
    title: "Operation",
    meta: "[METHOD] [path]",
    note: "Method and path render only when the registry controls them.",
  },
  {
    title: "Schema",
    meta: "Fields · types · constraints",
    note: "Fields, types and constraints come straight from the published schema.",
  },
  {
    title: "Errors",
    meta: "Identifiers · conditions",
    note: "Error identifiers and conditions are listed only as the source publishes them.",
  },
  {
    title: "Examples",
    meta: "Synthetic · versioned",
    note: "Examples are synthetic, tied to a version and never built from live data.",
  },
] as const;

export default function ApiDocsHero({
  onSearch,
}: {
  onSearch: (query: string) => void;
}) {
  const [value, setValue] = useState("");
  const [active, setActive] = useState(0);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(value.trim());
    document.getElementById("browse")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="w-full overflow-hidden bg-[#F6F4EE] text-[#12181D]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 pb-20 pt-12 sm:px-10 lg:grid-cols-[1fr_560px] lg:gap-8 lg:px-20 lg:pb-16 lg:pt-5">
        <div className="lg:pt-[52px]">
          <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#0F6B5E]">
            <span aria-hidden="true" className="block h-0.5 w-7 bg-[#0F6B5E]" />
            Developers / API Documentation
          </p>
          <h1 className="mt-5 text-[44px] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[60px] lg:text-[72px]">
            Build from the
            <br />
            <span className="text-[#0F6B5E]">source of truth.</span>
          </h1>
          <p className="mt-5 max-w-[640px] text-lg leading-7 text-[#4B5650]">
            Find source-controlled API contracts, version context, schemas,
            examples and errors only where they are approved for publication
            and current.
          </p>

          <form onSubmit={submit} role="search" className="mt-6 max-w-[626px]">
            <label htmlFor="api-search" className="text-xs font-medium">
              Search API Documentation
            </label>
            <div className="mt-2 flex items-center gap-2 rounded-[20px] border border-[#E3DCCB] bg-white py-2 pl-4 pr-2 shadow-[0_30px_60px_-40px_rgba(15,21,27,0.4)] focus-within:border-[#0F6B5E]">
              <Search className="h-5 w-5 shrink-0 text-[#4B5650]" aria-hidden="true" />
              <input
                id="api-search"
                type="search"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Search resources, operations, schemas or errors"
                className="min-h-12 min-w-0 flex-1 bg-transparent text-base text-[#12181D] placeholder:text-[#6B7280] focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-12 shrink-0 rounded-[10px] bg-[#0F6B5E] px-5 text-base font-medium text-white transition-opacity hover:opacity-90"
              >
                Search
              </button>
            </div>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a
              href="#browse"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-[10px] bg-[#12181D] px-5 text-base font-medium text-white transition-opacity hover:opacity-90"
            >
              Browse API documentation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/developers/status"
              className="inline-flex min-h-11 items-center gap-2 text-base font-medium hover:underline"
            >
              Check API Status
              <ArrowRight className="h-4 w-4 text-[#0F6B5E]" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-5 flex max-w-[626px] gap-2.5 rounded-2xl border border-[#E8D3AE] bg-[#F5E8D2] px-3.5 py-3 text-xs leading-5 text-[#3D2C0B]">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#8A5A12]" aria-hidden="true" />
            No endpoint, auth method, schema, limit or example is authoritative
            unless it resolves to an approved technical source.
          </p>
        </div>

        {/* Photo with the contract map card overlapping it */}
        <div className="relative lg:h-[760px]">
          <div className="relative h-[420px] overflow-hidden rounded-[30px] sm:h-[520px] lg:absolute lg:right-[22px] lg:top-0 lg:h-[620px] lg:w-[476px]">
            <Image
              src={`${API_IMG}/hero.webp`}
              alt="Support engineers working at laptops in a bright open office"
              fill
              priority
              sizes="(min-width:1024px) 476px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="relative mx-3 -mt-32 rounded-3xl bg-[#11181F] p-4 text-white shadow-[0_50px_90px_-40px_rgba(15,21,27,0.6)] sm:mx-8 lg:absolute lg:left-0 lg:top-[255px] lg:m-0 lg:w-[388px]">
            <div className="flex items-center justify-between gap-2 px-1 pb-2 pt-0.5">
              <p className="text-sm font-semibold">Contract map</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#8A99A3]">
                Template · source-filled
              </p>
            </div>

            <ol className="mt-1 flex flex-col gap-3">
              {CONTRACT_MAP.map((item, i) => {
                const on = active === i;
                return (
                  <li key={item.title} className="relative">
                    {i > 0 && (
                      <span
                        aria-hidden="true"
                        className="absolute -top-3 left-[29px] h-3 w-0.5 bg-[#4FD1BE]/40"
                      />
                    )}
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActive(i)}
                      className={`flex min-h-16 w-full items-center gap-2.5 rounded-2xl border px-3 py-2 text-left transition-colors ${
                        on
                          ? "border-[#4FD1BE] bg-[#0E2A2A]"
                          : "border-white/[0.08] bg-[#18222A] hover:border-white/20"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] font-mono text-xs font-semibold ${
                          on
                            ? "bg-[#4FD1BE] text-[#0B1419]"
                            : "bg-[#4FD1BE]/10 text-[#4FD1BE]"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm text-[#D6DEE3]">
                          {item.title}
                        </span>
                        <span className="mt-1 block truncate font-mono text-xs text-[#8A99A3]">
                          {item.meta}
                        </span>
                      </span>
                      <span className="rounded-full border border-[#E9C46A]/50 bg-white px-2 py-0.5 font-mono text-[10px] text-[#B8802A]">
                        source
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <p
              aria-live="polite"
              className="mt-4 rounded-xl border border-[#E9C46A]/40 bg-[#4FD1BE]/[0.06] px-3 py-2.5 font-mono text-xs uppercase leading-4 tracking-wide text-[#C6EEE7]"
            >
              {CONTRACT_MAP[active].note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
