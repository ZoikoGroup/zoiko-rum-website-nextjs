'use client';

import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

type Tone = 'teal' | 'amber' | 'red' | 'neutral';

const toneClass: Record<Tone, string> = {
  teal: 'bg-[#E2EFEC] outline-[#A8D5CC] text-[#0B6E69]',
  amber: 'bg-[#FBEFDC] outline-[#F0D2A6] text-[#7A4A12]',
  red: 'bg-[#FBEDEC] outline-[#F1C2BE] text-[#A3302A]',
  neutral: 'bg-white outline-[#D9D2C5] text-[#5A6169]',
};

interface Row {
  title: string;
  /** Generalized title shown when confidential titles are restricted */
  restrictedTitle: string;
  team: string;
  professional: string;
  jurisdiction: string;
  requirements: [string, Tone];
  approval: string;
  agreement: string;
  evidence: [string, Tone];
  action: string;
}

const rows: Row[] = [
  { title: 'EU data-transfer review', restrictedTitle: 'Restricted matter · Legal', team: 'Privacy team', professional: 'Example professional', jurisdiction: 'EMEA program', requirements: ['Action required', 'amber'], approval: 'Legal review · pending', agreement: 'SOW v3 · change pending', evidence: ['Incomplete', 'amber'], action: 'Explain status' },
  { title: 'Regulator response support', restrictedTitle: 'Restricted matter · Regulatory', team: 'Regulatory', professional: 'Example firm', jurisdiction: 'US · state context', requirements: ['Ready', 'teal'], approval: 'Approved', agreement: 'Agreement v2 · executed', evidence: ['Complete', 'teal'], action: 'Open source workflow' },
  { title: 'Policy refresh', restrictedTitle: 'Policy refresh', team: 'Compliance', professional: 'Example professional', jurisdiction: 'UK', requirements: ['Stale', 'amber'], approval: 'Superseded', agreement: 'SOW v4 · reapproval', evidence: ['Stale', 'amber'], action: 'Request review' },
  { title: 'Workplace investigation', restrictedTitle: 'Restricted matter · HR', team: 'Legal Ops', professional: '[Restricted]', jurisdiction: 'Context unknown', requirements: ['Unknown', 'neutral'], approval: 'Not started', agreement: '—', evidence: ['Restricted', 'red'], action: 'Request access' },
  { title: 'Contract playbook review', restrictedTitle: 'Contract playbook review', team: 'Legal Ops', professional: 'Example firm', jurisdiction: 'Multi-market', requirements: ['Blocked', 'red'], approval: 'Pending', agreement: 'Agreement v1 · draft', evidence: ['Incomplete', 'amber'], action: 'Explain status' },
];

const requirementStates = ['Any requirement state', 'Action required', 'Ready', 'Stale', 'Unknown', 'Blocked'];
const evidenceStates = ['Any evidence', 'Complete', 'Incomplete', 'Stale', 'Restricted'];

const Pill: React.FC<{ value: [string, Tone] }> = ({ value }) => (
  <span className={`px-2.5 py-0.5 rounded-full outline outline-1 outline-offset-[-1px] text-xs leading-5 whitespace-nowrap ${toneClass[value[1]]}`}>
    {value[0]}
  </span>
);

const selectClass =
  'h-11 px-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] focus:outline-2 focus:outline-[#0B6E69] text-sm text-[#0F151B]';

export const LegalWorkspace: React.FC = () => {
  const [restrict, setRestrict] = useState(true);
  const [query, setQuery] = useState('');
  const [reqFilter, setReqFilter] = useState(requirementStates[0]);
  const [evFilter, setEvFilter] = useState(evidenceStates[0]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const title = restrict ? r.restrictedTitle : r.title;
      return (
        (reqFilter === requirementStates[0] || r.requirements[0] === reqFilter) &&
        (evFilter === evidenceStates[0] || r.evidence[0] === evFilter) &&
        (!q || [title, r.team, r.professional, r.jurisdiction].some((v) => v.toLowerCase().includes(q)))
      );
    });
  }, [query, reqFilter, evFilter, restrict]);

  return (
    <section id="workspace" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Legal & compliance workspace · Product proof"
          title="Oversight across engagements —"
          accent="confidentiality intact."
          aside={
            <>
              Not matter management, GRC, CLM or e-billing. Toggle restricted titles to see confidentiality masking.
              <span className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={restrict}
                  onClick={() => setRestrict(!restrict)}
                  className={`relative w-10 h-6 rounded-full transition-colors ${restrict ? 'bg-[#0B6E69]' : 'bg-[#D9D2C5]'}`}
                >
                  <span className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform ${restrict ? 'translate-x-4' : ''}`} />
                  <span className="sr-only">Restrict confidential titles</span>
                </button>
                <span className="text-[#0F151B] text-sm">Restrict confidential titles</span>
              </span>
            </>
          }
        />

        <div className="mt-10 sm:mt-14 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] shadow-[0px_60px_90px_-60px_rgba(15,21,27,0.40)] overflow-hidden">
          {/* Search & filters */}
          <div className="p-4 sm:p-5 border-b border-[#E6E1D8] flex flex-wrap gap-2">
            <label className="flex-1 min-w-[220px] h-11 px-4 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] flex items-center gap-2.5">
              <Search className="w-4 h-4 text-[#6B7280] shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search permitted engagements…"
                className="flex-1 bg-transparent text-sm text-[#0F151B] placeholder:text-[#6B7280] outline-none"
              />
            </label>
            <select value={reqFilter} onChange={(e) => setReqFilter(e.target.value)} className={selectClass} aria-label="Requirement state">
              {requirementStates.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <select value={evFilter} onChange={(e) => setEvFilter(e.target.value)} className={selectClass} aria-label="Evidence state">
              {evidenceStates.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Mobile & tablet: cards */}
          <ul className="xl:hidden divide-y divide-[#E6E1D8]">
            {visible.map((r) => (
              <li key={r.title} className="px-4 sm:px-5 py-4 flex flex-col gap-2">
                <div>
                  <div className="text-[#0F151B] text-sm font-medium">{restrict ? r.restrictedTitle : r.title}</div>
                  <div className="text-[#5A6169] text-xs">{r.team} · {r.professional} · {r.jurisdiction}</div>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6169]">
                  <span>Requirements</span>
                  <Pill value={r.requirements} />
                  <span>Evidence</span>
                  <Pill value={r.evidence} />
                </div>
                <div className="text-[#2B333B] text-xs">{r.approval} · {r.agreement}</div>
                <button type="button" className="w-fit text-[#0B6E69] text-sm font-medium hover:underline">{r.action}</button>
              </li>
            ))}
          </ul>

          {/* Desktop: table */}
          <div className="hidden xl:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-[#2B333B] text-[11px] font-mono uppercase tracking-wide border-b border-[#E6E1D8]">
                  {['Engagement', 'Professional / firm', 'Jurisdiction context', 'Requirements', 'Approval', 'Agreement / change', 'Evidence', 'Action'].map((h) => (
                    <th key={h} className="px-3.5 py-3.5 font-normal first:pl-5">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1D8]">
                {visible.map((r) => (
                  <tr key={r.title} className="align-top">
                    <td className="pl-5 pr-3.5 py-4">
                      <div className="text-[#0F151B] font-medium">{restrict ? r.restrictedTitle : r.title}</div>
                      <div className="text-[#5A6169] text-xs">{r.team}</div>
                    </td>
                    <td className="px-3.5 py-4 text-[#0F151B]">{r.professional}</td>
                    <td className="px-3.5 py-4 text-[#0F151B]">{r.jurisdiction}</td>
                    <td className="px-3.5 py-4"><Pill value={r.requirements} /></td>
                    <td className="px-3.5 py-4 text-[#0F151B]">{r.approval}</td>
                    <td className="px-3.5 py-4 text-[#0F151B]">{r.agreement}</td>
                    <td className="px-3.5 py-4"><Pill value={r.evidence} /></td>
                    <td className="px-3.5 py-4">
                      <button type="button" className="text-[#0B6E69] font-medium hover:underline text-left">{r.action}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {visible.length === 0 && <p className="px-5 py-8 text-center text-[#5A6169] text-sm">No engagements match these filters.</p>}

          <div className="px-4 sm:px-5 py-3 bg-[#F3F1EC] border-t border-[#E6E1D8] flex flex-wrap items-center gap-2.5">
            <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
              Example
            </span>
            <span className="text-[#5A6169] text-xs">
              No chart or metric appears without a defined owner, denominator, source query and freshness policy.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegalWorkspace;
