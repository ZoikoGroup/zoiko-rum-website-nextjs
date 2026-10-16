'use client';

import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { describeService, families, servicesByRelevance, totalServices, type Outcome } from './data';

const PAGE_SIZE = 9;

interface BrowseDirectoryProps {
  query: string;
  onQuery: (q: string) => void;
  familyId: string | null;
  onFamily: (id: string | null) => void;
  outcome: Outcome | null;
  onClearOutcome: () => void;
  selected: string;
  onPreview: (name: string) => void;
}

export const BrowseDirectory: React.FC<BrowseDirectoryProps> = ({
  query,
  onQuery,
  familyId,
  onFamily,
  outcome,
  onClearOutcome,
  selected,
  onPreview,
}) => {
  const [sort, setSort] = useState<'relevance' | 'az'>('relevance');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = servicesByRelevance.filter(
      (s) =>
        (!familyId || s.family.id === familyId) &&
        (!outcome || outcome.services.includes(s.name)) &&
        (!q || s.name.toLowerCase().includes(q) || s.family.name.toLowerCase().includes(q)),
    );
    return sort === 'az' ? [...list].sort((a, b) => a.name.localeCompare(b.name)) : list;
  }, [query, familyId, outcome, sort]);

  // Reset paging whenever the filters change.
  const signature = `${query}|${familyId}|${outcome?.title}|${sort}`;
  const [paging, setPaging] = useState({ signature, limit: PAGE_SIZE });
  const limit = paging.signature === signature ? paging.limit : PAGE_SIZE;
  const visible = results.slice(0, limit);

  const familyButton = (id: string | null, label: string, count: number, dot?: string) => {
    const isActive = familyId === id;
    return (
      <button
        key={label}
        type="button"
        aria-pressed={isActive}
        onClick={() => onFamily(id)}
        className={`min-h-10 px-3.5 rounded-xl flex items-center gap-2.5 text-sm text-left whitespace-nowrap shrink-0 lg:w-full transition-colors ${
          isActive ? 'bg-[#0F151B] text-white' : 'text-[#0F151B] hover:bg-[#F6F5F2]'
        }`}
      >
        {dot && <span className="size-2 rounded-full shrink-0" style={{ backgroundColor: dot }} />}
        <span className="flex-1">{label}</span>
        <span className={`text-xs font-mono ${isActive ? 'text-gray-300' : 'text-[#6B7280]'}`}>{count}</span>
      </button>
    );
  };

  return (
    <section id="directory" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Service directory"
          title="Browse"
          accent="all services."
          aside="Search or filter the professional-service areas currently published on ZoikoRum. Select a service to preview it."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Family filter */}
          <div className="lg:col-span-3 lg:p-4 lg:bg-white lg:rounded-3xl lg:outline lg:outline-1 lg:outline-offset-[-1px] lg:outline-[#E6E1D8]">
            <div className="hidden lg:block px-3.5 pb-3 text-[#6B7280] text-[11px] font-mono uppercase tracking-wider">Family</div>
            <div className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
              {familyButton(null, 'All services', totalServices)}
              {families.map((f) => familyButton(f.id, f.name, f.services.length, f.dot))}
            </div>
          </div>

          <div className="lg:col-span-9">
            {/* Search + sort */}
            <div className="flex flex-col sm:flex-row gap-2">
              <label className="flex-1 h-11 px-4 bg-white rounded-full outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] flex items-center gap-2.5">
                <Search className="w-4 h-4 text-[#6B7280] shrink-0" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => onQuery(e.target.value)}
                  placeholder="Search services…"
                  aria-label="Search services"
                  className="flex-1 bg-transparent text-sm text-[#0F151B] placeholder:text-[#6B7280] outline-none"
                />
              </label>
              <div role="tablist" aria-label="Sort" className="w-fit p-1 bg-[#EFEDE7] rounded-full outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] flex gap-1">
                {[
                  ['relevance', 'Relevance'],
                  ['az', 'A–Z'],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={sort === id}
                    onClick={() => setSort(id as 'relevance' | 'az')}
                    className={`min-h-9 px-4 rounded-full text-sm transition-all ${
                      sort === id ? 'bg-white text-[#0F151B] font-medium shadow-sm' : 'text-[#5A6169] hover:text-[#0F151B]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {outcome && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-[#5A6169]">
                Showing services for
                <span className="pl-3 pr-1.5 py-1 bg-[#E2EFEC] rounded-full outline outline-1 outline-offset-[-1px] outline-[#A8D5CC] text-[#0B6E69] inline-flex items-center gap-1.5">
                  {outcome.title}
                  <button type="button" onClick={onClearOutcome} aria-label="Clear outcome filter" className="p-0.5 rounded-full hover:bg-white/60">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              </div>
            )}

            {/* Results */}
            {visible.length > 0 ? (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {visible.map((s) => {
                  const isSelected = s.name === selected;
                  return (
                    <div
                      key={s.name}
                      className={`p-5 bg-white rounded-3xl outline outline-offset-[-1px] flex flex-col ${
                        isSelected ? 'outline-2 outline-[#0B6E69]' : 'outline-1 outline-[#E6E1D8]'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-[#2B333B] text-[11px] font-mono uppercase tracking-wider">
                        <span className="size-2 rounded-full shrink-0" style={{ backgroundColor: s.family.dot }} />
                        {s.family.name}
                      </div>
                      <h3 className="mt-3 text-[#0F151B] text-lg font-medium">{s.name}</h3>
                      <p className="mt-2 text-[#5A6169] text-sm leading-5 flex-1">{describeService(s)}</p>
                      <div className="mt-4 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onPreview(s.name)}
                          className="inline-flex items-center gap-1 text-[#0B6E69] text-sm font-medium hover:underline"
                        >
                          {isSelected ? 'Previewing' : 'Preview service'}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        {s.family.regulated && (
                          <span className="px-2 py-0.5 bg-[#FBEFDC] rounded-md outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-xs">
                            Eligibility varies
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-4 p-8 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] text-center">
                <p className="text-[#0F151B] font-medium">No services match that search.</p>
                <a href="#post-requirement" className="mt-2 inline-flex items-center gap-1.5 text-[#0B6E69] text-sm font-medium hover:underline">
                  Describe your need instead <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}

            {results.length > limit && (
              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => setPaging({ signature, limit: limit + PAGE_SIZE })}
                  className="min-h-11 px-5 bg-white hover:bg-stone-50 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-base font-medium transition-colors"
                >
                  Show more services
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrowseDirectory;
