'use client';

import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

type Integrity = 'Source-linked' | 'Submitted' | 'Superseded' | 'Restricted';

interface EvidenceRow {
  evidence: string;
  type: string;
  source: string;
  object: string;
  linkedBy: string;
  visibility: string;
  integrity: Integrity;
}

const rows: EvidenceRow[] = [
  { evidence: 'Statement of Work v4', type: 'Contract', source: 'Contracts', object: 'SOW v4', linkedBy: 'System', visibility: 'Buyer · Professional', integrity: 'Source-linked' },
  { evidence: 'Milestone 2 acceptance criteria', type: 'Milestone', source: 'Contracts', object: 'Milestone 2 · v2', linkedBy: 'System', visibility: 'Buyer · Professional', integrity: 'Source-linked' },
  { evidence: 'Deliverable · submission 2', type: 'Deliverable', source: 'Milestones', object: 'Milestone 2 · sub. 2', linkedBy: 'Professional', visibility: 'Buyer · Professional', integrity: 'Submitted' },
  { evidence: 'Acceptance decision · changes requested', type: 'Acceptance', source: 'Milestones', object: 'Milestone 2 · decision', linkedBy: 'Finance Lead', visibility: 'Buyer · Professional', integrity: 'Source-linked' },
  { evidence: 'Review feedback thread', type: 'Message', source: 'Messages', object: 'Thread · Milestone 2', linkedBy: 'System', visibility: 'Buyer · Professional', integrity: 'Source-linked' },
  { evidence: 'Payment state · release restricted', type: 'Payment', source: 'Payment Protection', object: 'Milestone 2 · funding case', linkedBy: 'System', visibility: 'Buyer · Professional', integrity: 'Source-linked' },
  { evidence: 'Variance analysis notes', type: 'Party submission', source: 'Professional', object: '—', linkedBy: 'Professional', visibility: 'Buyer · Professional · Case operations', integrity: 'Submitted' },
  { evidence: 'Deliverable · submission 1', type: 'Deliverable', source: 'Milestones', object: 'Milestone 2 · sub. 1', linkedBy: 'Professional', visibility: 'Buyer · Professional', integrity: 'Superseded' },
  { evidence: 'Internal budget memo', type: 'Party submission', source: 'Buyer organization', object: '—', linkedBy: 'Org dispute contact', visibility: 'Organization-only', integrity: 'Restricted' },
];

const filters = ['All', 'Contract', 'Milestone', 'Deliverable', 'Acceptance', 'Message', 'Payment', 'Party submission'];

const integrityClass: Record<Integrity, string> = {
  'Source-linked': 'bg-[#E2EFEC] outline-[#A8D5CC] text-[#0B6E69]',
  Submitted: 'bg-white outline-[#D9D2C5] text-[#2B333B]',
  Superseded: 'bg-[#FBEFDC] outline-[#F0D2A6] text-[#7A4A12]',
  Restricted: 'bg-[#FBEDEC] outline-[#F1C2BE] text-[#A3302A]',
};

const IntegrityPill: React.FC<{ value: Integrity }> = ({ value }) => (
  <span className={`px-2.5 py-0.5 rounded-full outline outline-1 outline-offset-[-1px] text-xs leading-5 whitespace-nowrap ${integrityClass[value]}`}>
    {value}
  </span>
);

export const DisputeEvidence: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (filter === 'All' || r.type === filter) &&
        (!q || r.evidence.toLowerCase().includes(q) || r.object.toLowerCase().includes(q) || r.source.toLowerCase().includes(q)),
    );
  }, [filter, query]);

  return (
    <section id="evidence" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Evidence room"
          title="Source-linked evidence,"
          accent="with provenance."
          aside="An upload is never treated as verified truth. Every item shows where it came from and who can see it."
        />

        <div className="mt-10 sm:mt-14 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] overflow-hidden">
          {/* Search */}
          <div className="p-4 sm:px-5 bg-[#F3F1EC] border-b border-[#E6E1D8] flex flex-wrap items-center gap-3">
            <label className="flex-1 min-w-[220px] h-11 px-4 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] flex items-center gap-2.5">
              <Search className="w-4 h-4 text-[#6B7280] shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by label or source object…"
                className="flex-1 bg-transparent text-sm text-[#0F151B] placeholder:text-[#6B7280] outline-none"
              />
            </label>
            <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
              Sanitized demo
            </span>
          </div>

          {/* Filters */}
          <div className="px-4 sm:px-5 py-3 border-b border-[#E6E1D8] flex gap-2 overflow-x-auto no-scrollbar">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`min-h-9 px-3.5 rounded-full outline outline-1 outline-offset-[-1px] text-sm whitespace-nowrap transition-colors ${
                  filter === f ? 'bg-[#0F151B] outline-[#0F151B] text-white' : 'bg-white outline-[#D9D2C5] text-[#2B333B] hover:bg-stone-50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Mobile: cards */}
          <ul className="lg:hidden divide-y divide-[#E6E1D8]">
            {visible.map((r) => (
              <li key={r.evidence} className="px-4 sm:px-5 py-4 flex flex-col gap-2">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[#0F151B] text-sm font-medium">{r.evidence}</span>
                  <IntegrityPill value={r.integrity} />
                </div>
                <div className="text-[#5A6169] text-xs leading-5">
                  {r.type} · {r.source} · {r.object} · linked by {r.linkedBy}
                </div>
                <div className="text-[#6B7280] text-xs">Visible to: {r.visibility}</div>
              </li>
            ))}
          </ul>

          {/* Desktop: table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wider border-b border-[#E6E1D8]">
                  {['Evidence', 'Type', 'Source', 'Object / version', 'Linked by', 'Visibility', 'Integrity'].map((h) => (
                    <th key={h} className="px-4 py-3.5 font-normal first:pl-5">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1D8]">
                {visible.map((r) => (
                  <tr key={r.evidence}>
                    <td className="pl-5 pr-4 py-4 text-[#0F151B] font-medium max-w-[240px]">{r.evidence}</td>
                    <td className="px-4 py-4 text-[#2B333B]">{r.type}</td>
                    <td className="px-4 py-4 text-[#2B333B]">{r.source}</td>
                    <td className="px-4 py-4 text-[#2B333B]">{r.object}</td>
                    <td className="px-4 py-4 text-[#2B333B]">{r.linkedBy}</td>
                    <td className="px-4 py-4 text-[#5A6169] text-xs max-w-[180px]">{r.visibility}</td>
                    <td className="px-4 py-4"><IntegrityPill value={r.integrity} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {visible.length === 0 && (
            <p className="px-5 py-8 text-center text-[#5A6169] text-sm">No evidence matches this filter.</p>
          )}

          <p className="px-4 sm:px-5 py-3.5 bg-[#FBFAF8] border-t border-[#E6E1D8] text-[#5A6169] text-xs sm:text-sm leading-5">
            Actions are permissioned and logged: open detail · add note if allowed · request
            clarification · download if permitted. There is no &ldquo;edit source truth.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
};

export default DisputeEvidence;
