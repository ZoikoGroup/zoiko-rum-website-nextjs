'use client';

import React, { useState } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

type Integrity = 'Source-linked' | 'Submitted';

const evidence: { title: string; meta: string; integrity: Integrity }[] = [
  { title: 'Statement of Work v4', meta: 'Contracts · SOW v4', integrity: 'Source-linked' },
  { title: 'Milestone 2 acceptance criteria', meta: 'Contracts · Milestone 2 · v2', integrity: 'Source-linked' },
  { title: 'Deliverable · submission 2', meta: 'Milestones · Milestone 2 · sub. 2', integrity: 'Submitted' },
  { title: 'Acceptance decision · changes requested', meta: 'Milestones · Milestone 2 · decision', integrity: 'Source-linked' },
];

const baseTimeline = [
  { t: '[t5]', title: 'Evidence linked · SOW v4', meta: 'System · Contracts' },
  { t: '[t4]', title: 'Evidence requested', meta: 'Case operations · Dispute Resolution' },
  { t: '[t3]', title: 'Response submitted', meta: 'Professional · Dispute Resolution' },
  { t: '[t2]', title: 'Payment hold applied', meta: 'System · Payment Protection' },
  { t: '[t1]', title: 'Case filed', meta: 'Buyer · Dispute Resolution' },
];

const integrityClass: Record<Integrity, string> = {
  'Source-linked': 'bg-[#E2EFEC] outline-[#A8D5CC] text-[#0B6E69]',
  Submitted: 'bg-white outline-[#D9D2C5] text-[#2B333B]',
};

const PanelLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wider mb-2">{children}</div>
);

const Panel: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`p-4 sm:p-5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] ${className}`}>
    {children}
  </div>
);

export const DisputeWorkspace: React.FC = () => {
  const [outcome, setOutcome] = useState(false);

  const timeline = outcome
    ? [{ t: '[t6]', title: 'Outcome recorded · revision against criteria', meta: 'Authorized reviewer · Dispute Resolution' }, ...baseTimeline]
    : baseTimeline;

  const header = [
    ['Status', outcome ? 'Outcome recorded' : 'Evidence gathering'],
    ['Parties', 'Buyer · Professional'],
    ['Disputed', 'Milestone 2 · SOW v4'],
    ['Process', 'Facilitated review'],
    ['Opened', '[date]'],
  ];

  return (
    <section id="workspace" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Dispute workspace · Product proof"
          title="One case. Every source,"
          accent="status and next action."
          aside={
            <>
              Click completed stages, open evidence, and preview the outcome-recorded state.
              <span className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={outcome}
                  onClick={() => setOutcome(!outcome)}
                  className={`relative w-10 h-6 rounded-full transition-colors ${outcome ? 'bg-[#0B6E69]' : 'bg-[#D9D2C5]'}`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform ${
                      outcome ? 'translate-x-4' : ''
                    }`}
                  />
                  <span className="sr-only">Show outcome-recorded state</span>
                </button>
                <span className="text-[#0F151B] text-sm">Show outcome-recorded state</span>
              </span>
            </>
          }
        />

        <div className="mt-10 sm:mt-14 bg-[#FBFAF8] rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] shadow-[0px_60px_90px_-60px_rgba(15,21,27,0.40)] overflow-hidden">
          {/* A · Case header */}
          <div className="px-4 sm:px-6 py-5 bg-[#F3F1EC] border-b border-[#E6E1D8]">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <PanelLabel>A · Case header</PanelLabel>
                <div className="text-[#0F151B] text-lg font-semibold">Case DR-•••• · Finance Transformation</div>
              </div>
              <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
                Sanitized demo
              </span>
            </div>
            <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {header.map(([k, v]) => (
                <div key={k} className="flex items-baseline gap-1.5">
                  <dt className="text-[#5A6169] text-xs">{k}</dt>
                  <dd className="text-[#0F151B] text-base sm:text-lg font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Main column */}
            <div className="lg:col-span-8 p-4 sm:p-6 flex flex-col gap-4 lg:border-r border-[#E6E1D8]">
              {/* B · Next action */}
              <div className="p-5 bg-[#10161C] rounded-2xl text-white">
                <div className="text-[#9ED3C8] text-[11px] font-mono uppercase tracking-wider mb-2">B · Next action</div>
                {outcome ? (
                  <>
                    <div className="text-base font-semibold mb-1.5">No party action required · outcome recorded</div>
                    <p className="text-gray-300 text-sm leading-6 mb-4">
                      Downstream actions have been sent to the owning domains. Payment treatment follows
                      Payment Protection and the provider.
                    </p>
                  </>
                ) : (
                  <>
                    <div className="text-base font-semibold mb-1.5">Professional · provide acceptance-criteria evidence</div>
                    <p className="text-gray-300 text-sm leading-6 mb-4">
                      Case operations requested evidence linking submission 2 to each acceptance criterion.
                      Due date shown only if configured.
                    </p>
                  </>
                )}
                <a
                  href="#evidence"
                  className="min-h-10 px-4 bg-white hover:bg-stone-100 text-[#0F151B] text-sm font-medium rounded-[10px] inline-flex items-center transition-colors"
                >
                  {outcome ? 'View outcome record' : 'Open evidence room'}
                </a>
              </div>

              {/* D · Case summary */}
              <Panel>
                <PanelLabel>D · Case summary</PanelLabel>
                <dl className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-x-4 gap-y-1 sm:gap-y-2.5 text-sm">
                  <dt className="text-[#5A6169]">Issue category</dt>
                  <dd className="text-[#0F151B] font-medium mb-2 sm:mb-0">Acceptance disagreement</dd>
                  <dt className="text-[#5A6169]">Filer statement</dt>
                  <dd className="text-[#0F151B] mb-2 sm:mb-0">
                    &ldquo;Submission 2 does not meet the agreed acceptance criteria for the board reporting pack.&rdquo;
                  </dd>
                  <dt className="text-[#5A6169]">Requested outcome</dt>
                  <dd className="text-[#0F151B] mb-2 sm:mb-0">Revision against criteria · a request, not a promise</dd>
                  {outcome && (
                    <>
                      <dt className="text-[#5A6169]">Recorded outcome</dt>
                      <dd className="text-[#0B6E69] font-medium mb-2 sm:mb-0">Revision against criteria · reason recorded</dd>
                    </>
                  )}
                  <dt className="text-[#5A6169]">Process</dt>
                  <dd className="text-[#0F151B] font-medium mb-2 sm:mb-0">Facilitated review · terms v[n]</dd>
                  <dt className="text-[#5A6169]">Program</dt>
                  <dd className="text-[#0F151B] font-medium">[Jurisdiction / program qualifier]</dd>
                </dl>
              </Panel>

              {/* E · Evidence room */}
              <Panel>
                <div className="flex items-center justify-between gap-3">
                  <PanelLabel>E · Evidence room</PanelLabel>
                  <a href="#evidence" className="mb-2 text-[#0B6E69] text-xs font-mono uppercase tracking-wider inline-flex items-center gap-1 hover:underline">
                    Open full room <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <ul className="divide-y divide-dashed divide-[#E6E1D8]">
                  {evidence.map((e) => (
                    <li key={e.title} className="py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[#0F151B] text-sm sm:text-base font-medium">{e.title}</div>
                        <div className="text-[#5A6169] text-xs leading-5">{e.meta}</div>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full outline outline-1 outline-offset-[-1px] text-xs leading-5 shrink-0 ${integrityClass[e.integrity]}`}>
                        {e.integrity}
                      </span>
                    </li>
                  ))}
                </ul>
              </Panel>

              {/* F · Timeline */}
              <Panel>
                <div className="flex items-center justify-between gap-3">
                  <PanelLabel>F · Timeline</PanelLabel>
                  <span className="mb-2 text-[#0B6E69] text-xs font-mono inline-flex items-center gap-1">
                    Latest first <ArrowDown className="w-3.5 h-3.5" />
                  </span>
                </div>
                <ol className="divide-y divide-dashed divide-[#E6E1D8]">
                  {timeline.map((e) => (
                    <li key={e.t} className="py-3 grid grid-cols-[48px_1fr] sm:grid-cols-[100px_1fr] gap-3">
                      <span className="text-[#6B7280] text-xs font-mono pt-0.5">{e.t}</span>
                      <div>
                        <div className="text-[#0F151B] text-sm">{e.title}</div>
                        <div className="text-[#5A6169] text-xs leading-5">{e.meta}</div>
                      </div>
                    </li>
                  ))}
                </ol>
              </Panel>
            </div>

            {/* Side column */}
            <div className="lg:col-span-4 p-4 sm:p-6 flex flex-col gap-4 border-t lg:border-t-0 border-[#E6E1D8]">
              {/* G · Payment state */}
              <Panel>
                <PanelLabel>G · Payment state</PanelLabel>
                <div className="text-[#0F151B] text-base font-medium mb-1">
                  {outcome ? 'Release pending · per recorded outcome' : 'Release restricted · dispute hold'}
                </div>
                <p className="text-[#5A6169] text-xs leading-5 mb-3">
                  Source: Payment Protection · last update [timestamp] · read-only
                </p>
                <a
                  href="#payment"
                  className="min-h-9 px-3 bg-[#0F151B] hover:bg-[#1E2730] rounded-lg text-white text-xs inline-flex items-center transition-colors"
                >
                  {outcome ? 'What happens next?' : 'Why is this held?'}
                </a>
              </Panel>

              {/* H · Process & terms */}
              <Panel>
                <PanelLabel>H · Process &amp; terms</PanelLabel>
                <div className="text-[#0F151B] text-sm mb-3">Facilitated review · terms v[n]</div>
                <div className="flex flex-wrap gap-2">
                  {['Applicable terms', 'Privacy'].map((b) => (
                    <button key={b} type="button" className="min-h-9 px-3 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-xs hover:bg-stone-50">
                      {b}
                    </button>
                  ))}
                </div>
              </Panel>

              {/* J · Support */}
              <Panel>
                <PanelLabel>J · Support</PanelLabel>
                <div className="flex flex-wrap gap-2 mb-3">
                  {['Get help', 'Report access issue', 'Safety concern'].map((b) => (
                    <button key={b} type="button" className="min-h-9 px-3 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#0F151B] text-xs hover:bg-stone-50">
                      {b}
                    </button>
                  ))}
                </div>
                <p className="text-[#5A6169] text-xs">Safety concerns route to Trust &amp; Safety.</p>
              </Panel>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DisputeWorkspace;
