"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Shield } from "lucide-react";

type LayerKey =
  | "external"
  | "identity"
  | "api"
  | "event"
  | "boundary"
  | "authority";

const LAYERS: {
  key: LayerKey;
  label: string;
  mayShow: string;
  notShown: string;
}[] = [
  {
    key: "external",
    label: "External system",
    mayShow: "A generic enterprise application on the customer side.",
    notShown: "Named customer systems, vendors or specific ERP/CRM products.",
  },
  {
    key: "identity",
    label: "Identity & access",
    mayShow: "That every connection is identity-scoped and least-privilege.",
    notShown: "Auth methods, scopes, token lifetimes or credential formats.",
  },
  {
    key: "api",
    label: "API path",
    mayShow: "A request / response path to published contracts.",
    notShown: "Endpoints, schemas, rate limits or versions.",
  },
  {
    key: "event",
    label: "Event path",
    mayShow: "An event path carrying source-approved events.",
    notShown: "An event catalog, retry guarantees or signature schemes.",
  },
  {
    key: "boundary",
    label: "ZoikoRum boundary",
    mayShow: "Where the ZoikoRum platform begins and what it exposes.",
    notShown: "Internal services, regions or production topology.",
  },
  {
    key: "authority",
    label: "Authority & evidence",
    mayShow: "That approvals, payments, disputes and records stay governed.",
    notShown: "Automated approvals, payment moves or dispute outcomes via API.",
  },
];

const DEFAULT_MAY_SHOW = "Choose a layer to see what the public map may show.";
const DEFAULT_NOT_SHOWN =
  "Anything not established by an authoritative developer source.";

function IntegrationMap({ active }: { active: LayerKey | null }) {
  // Dim every layer except the selected one.
  const layer = (key: LayerKey) =>
    `transition-opacity duration-300 ${
      active && active !== key ? "opacity-25" : "opacity-100"
    }`;

  return (
    <svg
      viewBox="0 0 720 400"
      className="h-auto w-full min-w-[560px]"
      role="img"
      aria-label="Conceptual integration map: your enterprise system connects through identity and access to the ZoikoRum marketplace and engagement platform, which links to human authority and records."
    >
      {/* Identity & access column */}
      <g className={layer("identity")}>
        <rect
          x="220"
          y="20"
          width="96"
          height="370"
          rx="10"
          fill="rgba(233,196,106,0.06)"
          stroke="rgba(233,196,106,0.5)"
          strokeDasharray="5 5"
        />
        <text x="234" y="44" className="fill-[#7C8B96] font-mono text-[11px]">
          IDENTITY
        </text>
        <text x="234" y="60" className="fill-[#7C8B96] font-mono text-[11px]">
          &amp; ACCESS
        </text>
        <text x="234" y="370" className="fill-[#D6DEE3] text-[14px]">
          least privilege
        </text>
      </g>

      {/* API path */}
      <g className={layer("api")}>
        <path
          d="M176 192 C 260 186, 300 180, 362 182"
          fill="none"
          stroke="#4FD1BE"
          strokeWidth="2.4"
          strokeDasharray="10 7"
          className="motion-safe:animate-[dev-dash_1.6s_linear_infinite]"
        />
        <path
          d="M176 232 C 260 230, 300 222, 362 222"
          fill="none"
          stroke="#4FD1BE"
          strokeWidth="2.4"
          strokeDasharray="10 7"
          className="motion-safe:animate-[dev-dash_1.6s_linear_infinite]"
        />
        <text x="236" y="162" className="fill-[#D6DEE3] text-[14px]">
          request / response
        </text>
      </g>

      {/* Event path */}
      <g className={layer("event")}>
        <path
          d="M120 284 C 160 330, 300 345, 362 310"
          fill="none"
          stroke="#E9C46A"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="1 7"
          className="motion-safe:animate-[dev-dash_2.4s_linear_infinite]"
        />
        <text x="214" y="345" className="fill-[#D6DEE3] text-[14px]">
          events / webhooks
        </text>
      </g>

      {/* External system */}
      <g className={layer("external")}>
        <rect
          x="15"
          y="150"
          width="160"
          height="132"
          rx="12"
          fill="#141E25"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.3"
        />
        <text x="33" y="180" className="fill-[#7C8B96] font-mono text-[11px]">
          EXTERNAL
        </text>
        <text x="33" y="206" className="fill-white text-[16px] font-bold">
          Your enterprise
        </text>
        <text x="33" y="228" className="fill-white text-[16px] font-bold">
          system
        </text>
        <text x="33" y="260" className="fill-[#D6DEE3] text-[14px]">
          generic application
        </text>
      </g>

      {/* ZoikoRum boundary */}
      <g className={layer("boundary")}>
        <rect
          x="363"
          y="120"
          width="222"
          height="222"
          rx="22"
          fill="#0E2A2A"
          stroke="rgba(79,209,190,0.55)"
          strokeWidth="1.3"
        />
        <text x="385" y="150" className="fill-[#7C8B96] font-mono text-[11px]">
          ZOIKORUM
        </text>
        <text x="385" y="176" className="fill-white text-[16px] font-bold">
          Marketplace &amp;
        </text>
        <text x="385" y="198" className="fill-white text-[16px] font-bold">
          engagement platform
        </text>
        <rect
          x="385"
          y="226"
          width="176"
          height="28"
          rx="6"
          fill="rgba(79,209,190,0.1)"
        />
        <text x="398" y="245" className="fill-[#D6DEE3] text-[14px]">
          Published contracts
        </text>
        <rect
          x="385"
          y="264"
          width="176"
          height="28"
          rx="6"
          fill="rgba(233,196,106,0.1)"
        />
        <text x="398" y="283" className="fill-[#D6DEE3] text-[14px]">
          Source-approved events
        </text>
      </g>

      {/* Human authority + records */}
      <g className={layer("authority")}>
        <path
          d="M586 160 L 612 120"
          stroke="#9AA8B2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1 5"
        />
        <path
          d="M586 300 L 612 330"
          stroke="#9AA8B2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1 5"
        />
        <rect
          x="612"
          y="40"
          width="82"
          height="132"
          rx="12"
          fill="#141E25"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.3"
        />
        <text x="623" y="64" className="fill-[#7C8B96] font-mono text-[10px]">
          HUMAN
        </text>
        <text x="623" y="79" className="fill-[#7C8B96] font-mono text-[10px]">
          AUTHORITY
        </text>
        <text x="623" y="108" className="fill-[#D6DEE3] text-[14px]">
          approvals
        </text>
        <text x="623" y="126" className="fill-[#D6DEE3] text-[14px]">
          payments
        </text>
        <text x="623" y="144" className="fill-[#D6DEE3] text-[14px]">
          disputes
        </text>

        <rect
          x="612"
          y="260"
          width="82"
          height="132"
          rx="12"
          fill="#141E25"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.3"
        />
        <text x="623" y="284" className="fill-[#7C8B96] font-mono text-[10px]">
          RECORDS
        </text>
        <text x="623" y="299" className="fill-[#7C8B96] font-mono text-[10px]">
          EVIDENCE
        </text>
        <text x="623" y="328" className="fill-[#D6DEE3] text-[14px]">
          material
        </text>
        <text x="623" y="346" className="fill-[#D6DEE3] text-[14px]">
          actions
        </text>
      </g>
    </svg>
  );
}

export default function DevelopersHero() {
  const [active, setActive] = useState<LayerKey | null>(null);
  const current = LAYERS.find((l) => l.key === active);

  return (
    <section className="w-full bg-[#F4F2EC] p-2 sm:p-3">
      <div className="relative overflow-hidden rounded-[28px] bg-[#0B1419] text-white sm:rounded-[40px]">
        {/* Background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_40%,rgba(20,110,100,0.35),transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#8FD9CC]/[0.06] to-transparent"
        />

        <div className="relative mx-auto grid max-w-[1344px] grid-cols-1 gap-10 px-5 py-10 sm:px-10 sm:py-14 lg:grid-cols-[0.82fr_1fr] lg:gap-7 lg:px-[68px] lg:py-7 lg:pb-11">
          {/* Left column */}
          <div className="lg:pt-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8FD9CC]">
              Developers
            </p>
            <h1 className="mt-5 text-[44px] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[60px] lg:text-[72px]">
              Build governed connections{" "}
              <span className="text-[#5EEAD4]">to ZoikoRum.</span>
            </h1>
            <p className="mt-5 max-w-[540px] text-lg leading-7 text-white/80">
              Start with the integration map, then move to source-controlled API
              documentation, webhooks, integration guides and API status. Exact
              implementation details appear only when approved and current.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/api-documentation"
                className="inline-flex min-h-14 items-center gap-2.5 rounded-[10px] bg-white px-5 text-base font-medium text-[#0B1419] transition-opacity hover:opacity-90"
              >
                Explore API Documentation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/developers/guides"
                className="inline-flex min-h-14 items-center rounded-[10px] border border-[#2E3C45] px-5 text-base font-medium transition-colors hover:bg-white/5"
              >
                Browse Integration Guides
              </Link>
            </div>
            <Link
              href="/developers/status"
              className="mt-3 inline-flex min-h-11 items-center gap-2 text-base font-medium transition-opacity hover:opacity-75"
            >
              Check API Status
              <ArrowRight className="h-4 w-4 text-[#1F7A70]" aria-hidden="true" />
            </Link>

            <div className="mt-8 flex max-w-[517px] gap-2.5 rounded-2xl border border-[#8FD9CC]/30 bg-[#8FD9CC]/[0.06] px-3.5 py-3">
              <Shield
                className="mt-0.5 h-4 w-4 shrink-0 text-[#4FD1BE]"
                aria-hidden="true"
              />
              <p className="text-xs leading-5 text-[#C6EEE7]">
                Developer content is source-governed. This overview does not
                create production API behavior, credentials or entitlements.
              </p>
            </div>
          </div>

          {/* Right column: integration map */}
          <div className="flex flex-col gap-3">
            <div className="rounded-3xl border border-white/10 bg-[#111B21]/80 p-3.5 backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2.5 pt-0.5">
                <p className="text-sm font-semibold">Integration map</p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#7C8B96]">
                  Conceptual · not production topology
                </p>
              </div>
              <div className="overflow-x-auto">
                <IntegrationMap active={active} />
              </div>
            </div>

            <div
              role="group"
              aria-label="Integration map layers"
              className="flex flex-wrap gap-2"
            >
              {LAYERS.map((l) => {
                const selected = active === l.key;
                return (
                  <button
                    key={l.key}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(selected ? null : l.key)}
                    className={`inline-flex min-h-9 items-center gap-2 rounded-full border px-3 py-2 text-xs transition-colors ${
                      selected
                        ? "border-[#4FD1BE] bg-[#4FD1BE]/15 text-white"
                        : "border-white/20 text-white/85 hover:border-white/40"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-[3px] w-2.5 rounded-sm ${
                        selected ? "bg-[#4FD1BE]" : "bg-white/85"
                      }`}
                    />
                    {l.label}
                  </button>
                );
              })}
            </div>

            <div
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              aria-live="polite"
            >
              <div className="rounded-2xl border border-[#4FD1BE]/30 bg-[#4FD1BE]/[0.08] px-3.5 pb-4 pt-2.5 font-mono text-[10px] uppercase leading-4 tracking-wide text-[#4FD1BE]">
                <p>May show</p>
                <p className="mt-1">{current?.mayShow ?? DEFAULT_MAY_SHOW}</p>
              </div>
              <div className="rounded-2xl border border-[#E9C46A]/30 bg-[#E9C46A]/[0.08] px-3.5 pb-4 pt-2.5 font-mono text-[10px] uppercase leading-4 tracking-wide text-[#E9C46A]">
                <p>Not shown unless approved</p>
                <p className="mt-1">{current?.notShown ?? DEFAULT_NOT_SHOWN}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
