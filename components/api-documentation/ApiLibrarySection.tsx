"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, X } from "lucide-react";
import { Eyebrow, SectionHeading, sectionX } from "@/components/developers/shared";

type Page = {
  id: string;
  label: string;
  section: "Getting started" | "Reference" | "Shared";
  group?: string;
  operation?: boolean;
};

// Template nodes only — real values are filled by the API Contract Registry.
const GROUPS = ["[Resource group A]", "[Resource group B]", "[Resource group C]"];
const PAGES: Page[] = [
  { id: "reading", label: "Reading these docs", section: "Getting started" },
  ...GROUPS.flatMap((group, g) =>
    [1, 2, 3].map((n) => ({
      id: `op-${g}-${n}`,
      label: `[Operation title] ${n}`,
      section: "Reference" as const,
      group,
      operation: true,
    })),
  ),
  { id: "schemas", label: "Schemas & models", section: "Shared" },
  { id: "errors", label: "Errors", section: "Shared" },
];

const TABS = {
  Overview: [
    ["Identity", "Always", "API Contract Registry"],
    ["Method / path", "Source-controlled", "Never invented"],
    ["Authentication", "Approved source", "Link to canonical auth docs"],
    ["Permissions", "Public semantics approved", "No internal scope disclosure"],
    ["Related", "Canonical links", "Schemas, guides, events, status"],
  ],
  Request: [
    ["Parameters", "Source-controlled", "From the registry schema"],
    ["Headers", "Approved source", "No internal headers"],
    ["Body schema", "Published schema", "Link to Schemas & models"],
    ["Required fields", "Source-defined", "Never inferred"],
  ],
  Response: [
    ["Status codes", "Published", "Registry-defined only"],
    ["Body schema", "Published schema", "Link to Schemas & models"],
    ["Pagination", "If the source defines it", "No assumed pattern"],
  ],
  Errors: [
    ["Identifier", "Published", "Registry-defined"],
    ["Condition", "Approved source", "Plain-language cause"],
    ["Resolution", "Where documented", "Link to guide or support"],
  ],
  Examples: [
    ["Request example", "Synthetic", "No real customer data"],
    ["Response example", "Synthetic · versioned", "Matches the published schema"],
    ["Code snippet", "Approved source only", "Never AI-generated"],
  ],
} as const;
type Tab = keyof typeof TABS;

export default function ApiLibrarySection({
  query,
  onClearQuery,
}: {
  query: string;
  onClearQuery: () => void;
}) {
  const [selectedId, setSelectedId] = useState("op-0-1");
  const [openGroup, setOpenGroup] = useState<string | null>(GROUPS[0]);
  const [tab, setTab] = useState<Tab>("Overview");

  const q = query.toLowerCase();
  const matches = useMemo(
    () =>
      q
        ? PAGES.filter((p) =>
            `${p.label} ${p.group ?? ""} ${p.section}`.toLowerCase().includes(q),
          )
        : PAGES,
    [q],
  );
  const visible = new Set(matches.map((p) => p.id));
  const selected = PAGES.find((p) => p.id === selectedId) ?? PAGES[1];

  const select = (p: Page) => {
    setSelectedId(p.id);
    setTab("Overview");
  };

  const pageButton = (p: Page, nested = false) => {
    const on = p.id === selectedId;
    return (
      <button
        key={p.id}
        type="button"
        onClick={() => select(p)}
        aria-current={on ? "page" : undefined}
        className={`flex w-full items-center rounded-lg px-2.5 text-left transition-colors ${
          nested ? "min-h-9 text-xs" : "min-h-10 gap-2 text-sm"
        } ${
          on
            ? "bg-[#E7ECE9] font-semibold text-[#0D3F38]"
            : "text-[#2B3338] hover:bg-[#EFEDE6]"
        }`}
      >
        {!nested && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
        {p.label}
      </button>
    );
  };

  const sectionLabel = (label: string) => (
    <p className="px-1 pb-0.5 pt-2 font-mono text-[10px] font-medium uppercase tracking-wider text-[#6B7280]">
      {label}
    </p>
  );

  const crumbs = ["API Documentation", selected.group, selected.label].filter(Boolean);

  return (
    <section
      id="browse"
      className="scroll-mt-24 border-y border-[#E7E4DA] bg-white py-20 lg:py-28"
    >
      <div className={sectionX}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Browse API documentation</Eyebrow>
            <SectionHeading
              lead={
                <>
                  Browse published
                  <br />
                </>
              }
              accent="API documentation."
            />
          </div>
          <p className="max-w-[440px] text-base leading-6 text-[#4B5650]">
            Explore the technical records that have been approved for public
            use. Unpublished or restricted contracts do not appear here. Below
            is the library template — every value is filled by the API Contract
            Registry.
          </p>
        </div>

        <div className="mt-14 flex flex-col overflow-hidden rounded-3xl border border-[#12181D]/[0.08] bg-white shadow-[0_60px_100px_-60px_rgba(15,21,27,0.4)] md:flex-row">
          {/* Sidebar */}
          <nav
            aria-label="API documentation library"
            className="flex shrink-0 flex-col gap-1.5 border-b border-[#E7E4DA] bg-[#FAF9F6] p-4 md:w-64 md:border-b-0 md:border-r"
          >
            <div className="flex items-center justify-between rounded-xl border border-[#E7E4DA] bg-white px-3 py-2.5 text-xs">
              <span>Version</span>
              <span className="font-mono font-bold">[current · source]</span>
            </div>

            {q && (
              <div className="mt-1 flex items-start justify-between gap-2 rounded-xl bg-[#E2EEEA] px-3 py-2 text-xs text-[#0D3F38]">
                <span>
                  {matches.length} {matches.length === 1 ? "match" : "matches"} for
                  “{query}”
                </span>
                <button
                  type="button"
                  onClick={onClearQuery}
                  aria-label="Clear search"
                  className="shrink-0"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            {q && matches.length === 0 && (
              <p className="px-1 pt-1 text-xs leading-5 text-[#4B5650]">
                Nothing published matches your search. Unpublished or restricted
                contracts never appear here.
              </p>
            )}

            {PAGES.some((p) => p.section === "Getting started" && visible.has(p.id)) && (
              <>
                {sectionLabel("Getting started")}
                {PAGES.filter((p) => p.section === "Getting started" && visible.has(p.id)).map((p) =>
                  pageButton(p),
                )}
              </>
            )}

            {GROUPS.some((g) => PAGES.some((p) => p.group === g && visible.has(p.id))) && (
              <>
                {sectionLabel("Reference")}
                {GROUPS.map((group) => {
                  const ops = PAGES.filter((p) => p.group === group && visible.has(p.id));
                  if (ops.length === 0) return null;
                  const expanded = Boolean(q) || openGroup === group;
                  return (
                    <div key={group}>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setOpenGroup(openGroup === group ? null : group)}
                        className="flex min-h-10 w-full items-center gap-2 rounded-[10px] px-2.5 text-left text-sm text-[#2B3338] hover:bg-[#EFEDE6]"
                      >
                        {expanded ? (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {group}
                      </button>
                      {expanded && (
                        <div className="ml-4 flex flex-col gap-0.5 border-l border-[#E7E4DA] pl-3">
                          {ops.map((p) => pageButton(p, true))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </>
            )}

            {PAGES.some((p) => p.section === "Shared" && visible.has(p.id)) && (
              <>
                {sectionLabel("Shared")}
                {PAGES.filter((p) => p.section === "Shared" && visible.has(p.id)).map((p) =>
                  pageButton(p),
                )}
              </>
            )}

            <p className="mt-auto border-t border-[#E3DCCB] px-1 pt-3 text-xs leading-4 text-[#4B5650] md:mt-7">
              Nodes come from the registry. No invented resources, endpoints or
              “v1/v2” selector.
            </p>
          </nav>

          {/* Detail */}
          <div className="flex min-w-0 flex-1 flex-col gap-3.5 px-5 py-5 sm:px-6">
            <p className="font-mono text-xs leading-5 text-[#4B5650]">
              {crumbs.join(" / ")}
            </p>
            <h3 className="text-2xl font-semibold leading-10">{selected.label}</h3>

            <ul className="flex flex-wrap gap-1.5 text-xs">
              <li className="rounded-full border border-[#E3DCCB] px-2.5 py-1">
                Doc ID · [stable id]
              </li>
              <li className="rounded-full border border-[#E3DCCB] px-2.5 py-1">
                Version · [source]
              </li>
              <li className="rounded-full bg-[#E2EEEA] px-2.5 py-1 font-medium text-[#0F6B5E]">
                Current
              </li>
              <li className="rounded-full border border-[#E3DCCB] px-2.5 py-1">
                Reviewed · [date]
              </li>
            </ul>

            <p className="text-base leading-6 text-[#2B3338]">
              [Concise functional description from the approved technical
              source.]
            </p>

            {selected.operation && (
              <div className="flex items-center gap-2.5 overflow-x-auto rounded-xl bg-[#11181F] px-3.5 py-2.5 font-mono text-sm">
                <span className="shrink-0 rounded-md bg-[#4FD1BE]/15 px-2 py-0.5 font-semibold text-[#4FD1BE]">
                  [METHOD]
                </span>
                <span className="whitespace-nowrap text-[#D6DEE3]">
                  [/path rendered only when source-controlled]
                </span>
              </div>
            )}

            <div
              role="tablist"
              aria-label="Operation detail"
              className="flex gap-1 overflow-x-auto border-b border-[#E7E4DA]"
            >
              {(Object.keys(TABS) as Tab[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  id={`api-tab-${t}`}
                  aria-selected={tab === t}
                  aria-controls="api-tab-panel"
                  onClick={() => setTab(t)}
                  className={`relative min-h-11 shrink-0 px-3.5 text-sm transition-colors ${
                    tab === t
                      ? "font-semibold text-[#0F6B5E] after:absolute after:inset-x-2.5 after:bottom-0 after:h-[3px] after:rounded-t-[3px] after:bg-[#0F6B5E]"
                      : "text-[#4B5650] hover:text-[#12181D]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div
              id="api-tab-panel"
              role="tabpanel"
              aria-labelledby={`api-tab-${tab}`}
              className="overflow-x-auto rounded-2xl border border-[#E7E4DA]"
            >
              <table className="w-full min-w-[520px] text-left text-xs text-[#4B5650]">
                <thead className="bg-[#F6F4EE] font-mono text-[10px] uppercase tracking-wide">
                  <tr>
                    <th scope="col" className="px-3.5 py-2.5 font-normal">Block</th>
                    <th scope="col" className="px-3.5 py-2.5 font-normal">Shown when</th>
                    <th scope="col" className="px-3.5 py-2.5 font-normal">Source rule</th>
                  </tr>
                </thead>
                <tbody>
                  {TABS[tab].map(([block, when, rule]) => (
                    <tr key={block} className="border-t border-[#E7E4DA]">
                      <th scope="row" className="px-3.5 py-2.5 font-normal">
                        <span className="rounded-md bg-[#EEEDEA] px-1.5 py-0.5 font-mono">
                          {block}
                        </span>
                      </th>
                      <td className="px-3.5 py-2.5">{when}</td>
                      <td className="px-3.5 py-2.5">{rule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <button
                type="button"
                onClick={() => select(PAGES.find((p) => p.id === "schemas")!)}
                className="min-h-9 rounded-lg border border-[#E3DCCB] px-3 hover:border-[#0F6B5E]"
              >
                Related schema
              </button>
              {[
                ["Webhooks (events)", "/developers/webhooks"],
                ["Integration Guide", "/developers/guides"],
                ["API Status", "/developers/status"],
              ].map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className="inline-flex min-h-9 items-center rounded-lg border border-[#E3DCCB] px-3 hover:border-[#0F6B5E]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
