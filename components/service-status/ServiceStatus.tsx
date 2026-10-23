"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

const STATES = [
  "Operational",
  "Degraded",
  "Partial disruption",
  "Maintenance",
  "Unknown",
  "Stale",
] as const;

type StateName = (typeof STATES)[number];

export default function ServiceStatus() {
  const [state, setState] = useState<StateName>("Degraded");

  return (
    <section className="w-full bg-[#F7F5F0] p-2 font-sans text-[#14181C] sm:p-4">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[32px] sm:rounded-[40px]">
        <Image
          src="/images/service/1.png"
          alt="Modern office meeting room with floor-to-ceiling windows"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0F151B8C] via-[#0F151B59] to-[#EEF0EE]"
          aria-hidden="true"
        />

        <div className="relative px-6 pb-8 pt-8 sm:px-10 lg:px-[44px]">
          <p className="w-fit rounded-lg bg-white px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#14181C] sm:text-sm">
            Security &amp; privacy · Service status
          </p>

          <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h1 className="max-w-[760px] text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-[54px] lg:text-[64px]">
                Current service status —{" "}
                <span className="text-[#2F9E63]">
                  with source and freshness visible.
                </span>
              </h1>
              <p className="mt-6 max-w-[560px] text-base leading-[1.7] text-white/90 lg:text-lg">
                See the current source-backed state of ZoikoRum services, active
                incidents and approved maintenance. Status information is
                time-sensitive; each live state shows when it was last updated
                and what scope it applies to.
              </p>
            </div>

            <div className="lg:justify-self-end">
              <p className="mb-2 text-right font-mono text-[11px] uppercase tracking-[0.12em] text-white/70 sm:text-xs">
                Preview a source state (example data)
              </p>
              <div
                role="group"
                aria-label="Preview a source state"
                className="flex flex-wrap justify-end gap-x-1 gap-y-2 rounded-xl bg-black/45 p-3 backdrop-blur-sm"
              >
                {STATES.map((item) => {
                  const active = state === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setState(item)}
                      className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                        active
                          ? "bg-white font-semibold text-[#14181C]"
                          : "text-white/85 hover:bg-white/10"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[1.25fr_1.05fr_0.8fr]">
            <article className="rounded-[24px] bg-white p-6 shadow-[0_24px_40px_rgba(20,24,28,0.12)] sm:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6B6F73]">
                Overall status · [Published scope]
              </p>
              <h2 className="mt-4 flex items-center gap-3 text-[40px] font-semibold tracking-[-0.03em] sm:text-[48px]">
                <span
                  className="block h-4 w-4 rounded-full bg-[#B8802A]"
                  aria-hidden="true"
                />
                {state}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3C4348]">
                Services remain available with approved degradation for
                [Approved component B]. See the incident for user-facing impact.
              </p>

              <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F4F2EC] px-4 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B6F73]">
                    Last updated
                    <br />
                    [Authoritative timestamp]
                  </dt>
                </div>
                <div className="rounded-xl bg-[#F4F2EC] px-4 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B6F73]">
                    Source
                  </dt>
                  <dd className="mt-1 text-sm font-medium">Status authority</dd>
                </div>
              </dl>

              <p className="mt-4 flex items-center gap-2 text-sm text-[#3C4348]">
                <span
                  className="block h-2 w-2 rounded-full bg-[#0B5E55]"
                  aria-hidden="true"
                />
                Current · updated 1 min 16 sec ago
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="#"
                  className="rounded-lg bg-[#14181C] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  View incident details
                </Link>
                <Link
                  href="#"
                  className="rounded-lg border border-[#DAD6CA] bg-white px-5 py-3 text-sm font-semibold transition-colors hover:bg-[#F4F2EC]"
                >
                  Still having trouble?
                </Link>
              </div>
            </article>

            <article className="rounded-[24px] bg-white p-6 shadow-[0_16px_30px_rgba(20,24,28,0.08)]">
              <div className="flex items-center justify-between border-b border-[#ECE9E0] pb-4">
                <h3 className="text-base font-semibold">Active incidents</h3>
                <span className="rounded-full bg-[#FBEBD0] px-3 py-1 text-xs font-medium text-[#8A5A12]">
                  1 active
                </span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <p className="text-base font-semibold">
                  [Approved incident title]
                </p>
                <span className="shrink-0 rounded-full bg-[#FBEBD0] px-3 py-1 text-xs font-medium text-[#8A5A12]">
                  Investigating
                </span>
              </div>
              <p className="mt-3 text-sm text-[#4B5256]">
                Affects: [Approved component B]
              </p>
              <p className="mt-1.5 text-sm text-[#4B5256]">
                Started [time] · Last updated [time]
              </p>
              <Link
                href="#"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0B5E55] transition-opacity hover:opacity-80"
              >
                Open incident
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>

            <article className="rounded-[24px] border border-dashed border-[#D5D1C4] bg-[#FCFBF9] p-6">
              <div className="flex items-center justify-between border-b border-[#ECE9E0] pb-4">
                <h3 className="text-base font-semibold">Planned maintenance</h3>
                <span className="rounded-full border border-[#DAD6CA] bg-white px-3 py-1 text-xs font-medium text-[#4B5256]">
                  Scheduled
                </span>
              </div>
              <p className="mt-4 text-base font-semibold">
                [Approved maintenance title]
              </p>
              <p className="mt-3 text-sm text-[#4B5256]">
                Window: [start] – [end] · [timezone]
              </p>
              <p className="mt-1.5 text-sm text-[#4B5256]">
                Affects: [Approved component]
              </p>
              <p className="mt-3 text-xs text-[#6B6F73]">
                Planned times are not guarantees.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
