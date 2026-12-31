"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, ChevronDown, Info, Search } from "lucide-react";
import FirmCard from "./FirmCard";
import { firms, type DeliveryMode } from "./data";
import { SIGN_IN_URL, wrap } from "@/components/directory";

const noFilters = { category: "", office: "", status: "", delivery: [] as DeliveryMode[] };
const deliveryModes: DeliveryMode[] = ["Remote", "On-site"];
const unique = (values: string[]) => [...new Set(values)];
const categories = unique(firms.map((f) => f.category));
const offices = unique(firms.map((f) => f.office));
const checks = unique(firms.map((f) => f.check));

function Select({ label, value, onChange, disabled, children }: { label: string; value: string; onChange?: (value: string) => void; disabled?: boolean; children: ReactNode }) {
  return (
    <label className="block text-[15px] font-semibold">
      {label}
      <span className="relative mt-2 block">
        <select
          value={value}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.value)}
          className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-[#14202B]/20 bg-white pl-3.5 pr-10 text-base font-normal text-[#14202B] disabled:cursor-not-allowed disabled:bg-[#F5F5F2] disabled:text-[#66707A] disabled:opacity-100"
        >
          {children}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-3.5 top-4 h-4 w-4" />
      </span>
    </label>
  );
}

export default function FirmDirectory() {
  const resultsRef = useRef<HTMLElement>(null);
  const [searchText, setSearchText] = useState("");
  const [query, setQuery] = useState("");
  // Filter edits stay in `draft` until "Apply filters" is pressed.
  const [draft, setDraft] = useState(noFilters);
  const [filters, setFilters] = useState(noFilters);
  const [sort, setSort] = useState("asc");
  const [saveNotice, setSaveNotice] = useState(false);

  const term = query.toLowerCase();
  const results = firms
    .filter(
      (f) =>
        `${f.name} ${f.category}`.toLowerCase().includes(term) &&
        (!filters.category || f.category === filters.category) &&
        (!filters.office || f.office === filters.office) &&
        (!filters.status || f.check === filters.status) &&
        (!filters.delivery.length || filters.delivery.some((mode) => f.delivery.includes(mode))),
    )
    .sort((a, b) => a.name.localeCompare(b.name) * (sort === "asc" ? 1 : -1));

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    setQuery(searchText.trim());
    resultsRef.current?.scrollIntoView();
  };

  const clearFilters = () => {
    setDraft(noFilters);
    setFilters(noFilters);
  };

  const clearAll = () => {
    clearFilters();
    setSearchText("");
    setQuery("");
  };

  const toggleDelivery = (mode: DeliveryMode) =>
    setDraft((d) => ({
      ...d,
      delivery: d.delivery.includes(mode) ? d.delivery.filter((m) => m !== mode) : [...d.delivery, mode],
    }));

  return (
    <>
      <section className="bg-[#0F1D26] text-white">
        <div className={`${wrap} grid grid-cols-1 items-center gap-10 pb-12 pt-10 lg:grid-cols-[minmax(0,680px)_minmax(0,500px)] lg:justify-between lg:pb-16 lg:pt-11`}>
          <div>
            <nav aria-label="Breadcrumb" className="text-[15px] text-[#5FD6AE]">
              <ol className="flex gap-2.5">
                <li><Link href="/" className="hover:underline">Home</Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page">Browse Firms</li>
              </ol>
            </nav>
            <h1 className="mt-4 text-5xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-7xl">Browse Firms</h1>
            <p className="mt-6 max-w-[560px] text-lg leading-[1.55] text-[#BFCBCB] sm:text-xl sm:leading-[31px]">
              Discover independent professional-services firms by name or service. Verify suitability using
              the firm profile and appropriate sources.
            </p>
            <form role="search" onSubmit={submitSearch} className="mt-8">
              <label htmlFor="firm-search" className="text-[15px] font-semibold">Search firms</label>
              <div className="mt-2.5 flex h-16 items-center rounded-full bg-white p-2 pl-5 focus-within:ring-2 focus-within:ring-[#5FD6AE] focus-within:ring-offset-2 focus-within:ring-offset-[#0F1D26] sm:pl-6">
                <Search aria-hidden className="h-[18px] w-[18px] shrink-0 text-[#4A5560]" />
                <input
                  id="firm-search"
                  type="search"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Firm name or service"
                  className="min-w-0 flex-1 bg-transparent px-3.5 text-[17px] text-[#14202B] outline-none placeholder:text-[#66707A]"
                />
                <button type="submit" className="h-full cursor-pointer rounded-full bg-[#5FD6AE] px-5 text-[17px] font-semibold text-[#0F1D26] transition-colors hover:bg-[#8AE5C6] sm:px-7">
                  Search
                </button>
              </div>
            </form>
          </div>
          <Image
            src="/images/browse-professional-services-firms/hero-comparing-documents.webp"
            alt="Two people comparing printed documents at a table"
            width={500}
            height={375}
            loading="eager"
            fetchPriority="high"
            className="w-full max-w-[500px] rounded-[28px]"
          />
        </div>
      </section>

      <section
        ref={resultsRef}
        aria-labelledby="firms-heading"
        className={`${wrap} grid scroll-mt-32 grid-cols-1 items-start gap-6 pt-10 lg:grid-cols-[302px_minmax(0,1fr)] lg:pt-14`}
      >
        <form
          aria-label="Filter firms"
          onSubmit={(e) => {
            e.preventDefault();
            setFilters(draft);
          }}
          className="rounded-3xl border border-[#14202B]/10 bg-white p-6"
        >
          <h2 className="text-[22px] font-bold leading-8 tracking-tight">Filters</h2>
          <div className="mt-5 space-y-6">
            <Select label="Service category" value={draft.category} onChange={(category) => setDraft({ ...draft, category })}>
              <option value="">Any category</option>
              {categories.map((v) => <option key={v}>{v}</option>)}
            </Select>
            <div>
              <Select label="Service" value="" disabled>
                <option value="">Any service</option>
              </Select>
              <p className="mt-2 text-sm leading-5 text-[#4A5560]">These examples don’t list individual services.</p>
            </div>
            <Select label="Firm office location" value={draft.office} onChange={(office) => setDraft({ ...draft, office })}>
              <option value="">Any office location</option>
              {offices.map((v) => <option key={v}>{v}</option>)}
            </Select>
            <fieldset>
              <legend className="text-[15px] font-semibold">Delivery mode</legend>
              {deliveryModes.map((mode) => (
                <label key={mode} className="mt-1 flex h-9 w-fit cursor-pointer items-center gap-3 text-base">
                  <input
                    type="checkbox"
                    checked={draft.delivery.includes(mode)}
                    onChange={() => toggleDelivery(mode)}
                    className="h-[22px] w-[22px] cursor-pointer accent-[#0B6E69]"
                  />
                  {mode}
                </label>
              ))}
            </fieldset>
            <Select label="Verification status" value={draft.status} onChange={(status) => setDraft({ ...draft, status })}>
              <option value="">Any status</option>
              {checks.map((v) => <option key={v}>{v}</option>)}
            </Select>
          </div>
          <button type="submit" className="mt-[22px] h-12 w-full cursor-pointer rounded-full bg-[#0B6E69] text-[17px] font-semibold text-white transition-colors hover:bg-[#095955]">
            Apply filters
          </button>
          <button type="button" onClick={clearFilters} className="mt-2 h-12 w-full cursor-pointer rounded-full border border-[#14202B]/20 text-[17px] font-semibold transition-colors hover:bg-[#F5F5F2]">
            Clear filters
          </button>
        </form>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 id="firms-heading" className="text-[34px] font-bold leading-10 tracking-tight">Firms</h2>
              <p role="status" className="text-[15px] text-[#4A5560]">
                {results.length} illustrative {results.length === 1 ? "example" : "examples"}
                {query && ` for “${query}”`}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <label className="relative flex h-11 items-center rounded-full border border-[#14202B]/20 pl-4 text-[15px] font-semibold focus-within:ring-2 focus-within:ring-[#0B6E69]">
                Sort by
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-full cursor-pointer appearance-none bg-transparent pl-2 pr-9 font-normal text-[#14202B] outline-none">
                  <option value="asc">Name A–Z</option>
                  <option value="desc">Name Z–A</option>
                </select>
                <ChevronDown aria-hidden className="pointer-events-none absolute right-3.5 h-4 w-4" />
              </label>
              <button
                type="button"
                aria-expanded={saveNotice}
                aria-controls="save-search-notice"
                onClick={() => setSaveNotice((v) => !v)}
                className="flex h-11 cursor-pointer items-center gap-3 rounded-full bg-[#14202B] px-[18px] text-[15px] font-semibold text-white transition-colors hover:bg-[#0B6E69]"
              >
                <Bookmark aria-hidden className="h-4 w-4" />
                Save search
              </button>
            </div>
          </div>

          <p id="save-search-notice" hidden={!saveNotice} className="mt-4 rounded-2xl bg-[#DCEBE8] px-5 py-3.5 text-[15px] leading-6">
            Saved searches are kept in your account, and saving one doesn’t turn on alerts.{" "}
            <Link href={SIGN_IN_URL} className="font-semibold text-[#0A5A52] underline underline-offset-2">Sign in to continue</Link>
          </p>

          <p className="mt-3.5 flex gap-2.5 text-[14.5px] leading-[22px] text-[#4A5560]">
            <Info aria-hidden className="mt-[3px] h-4 w-4 shrink-0" />
            <span>
              These firms are synthetic examples. Verification describes defined checks. It does not guarantee
              suitability, performance or outcomes.{" "}
              <Link href="/professional-disclaimer" className="font-semibold text-[#0A5A52] underline underline-offset-2">Professional Disclaimer</Link>
            </span>
          </p>

          {results.length ? (
            <ul className="mt-[18px] space-y-3.5">
              {results.map((firm) => <FirmCard key={firm.id} firm={firm} />)}
            </ul>
          ) : (
            <div className="mt-[18px] rounded-[20px] border border-[#14202B]/10 bg-white px-6 py-12 text-center">
              <h3 className="text-xl font-bold">No firms match</h3>
              <p className="mt-2 text-[#4A5560]">Try a broader search or remove a filter.</p>
              <button type="button" onClick={clearAll} className="mt-5 h-11 cursor-pointer rounded-full bg-[#14202B] px-5 text-[15px] font-semibold text-white hover:bg-[#0B6E69]">
                Clear search and filters
              </button>
            </div>
          )}

          <nav aria-label="Results pages" className="mt-6 flex items-center justify-center gap-3.5 text-[15px]">
            <button type="button" disabled className="h-11 rounded-full border border-[#14202B]/10 px-4 text-[#7D858C]">Previous</button>
            <span aria-current="page" className="font-semibold">Page 1</span>
            <button type="button" disabled className="h-11 rounded-full border border-[#14202B]/10 px-4 text-[#7D858C]">Next</button>
          </nav>
        </div>
      </section>
    </>
  );
}
