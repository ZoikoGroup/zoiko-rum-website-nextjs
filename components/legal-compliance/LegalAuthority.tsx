'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const roles = [
  { name: 'Requester', verb: 'Initiates', responsibility: 'Describes the need and starts the engagement request.', rule: 'Requesting never implies approval authority.' },
  { name: 'Legal reviewer', verb: 'Reviews', responsibility: 'Reviews legal/compliance aspects when configured.', rule: 'Review outcome is source-linked; no silent approval.' },
  { name: 'Compliance / Privacy', verb: 'Reviews area', responsibility: 'Reviews compliance, privacy or data-handling aspects when configured.', rule: 'Area review covers its area only — not overall approval.' },
  { name: 'Budget owner', verb: 'Commercial', responsibility: 'Approves the commercial commitment within assigned authority.', rule: 'Commercial approval does not cover legal review.' },
  { name: 'Approver', verb: 'Approves', responsibility: 'Gives the organizational approval required by policy.', rule: 'Approval binds to a specific scope and agreement version.' },
  { name: 'Signatory', verb: 'Signs', responsibility: 'Executes the agreement where signature authority is configured.', rule: 'Signature authority is explicit, never inferred from seniority.' },
  { name: 'Auditor / viewer', verb: 'Reads', responsibility: 'Reviews authorized records and evidence read-only.', rule: 'Read access never grants any decision authority.' },
];

export const LegalAuthority: React.FC = () => {
  const [active, setActive] = useState(1);
  const role = roles[active];

  return (
    <section id="authority" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Authority & approvals"
          title="Seven roles."
          accent="No inferred authority."
          aside="Select a role to see its responsibility and the rule that keeps it separate."
        />

        <ol className="mt-10 sm:mt-14 flex items-stretch gap-2 overflow-x-auto no-scrollbar pb-2">
          {roles.map((r, idx) => {
            const isActive = idx === active;
            return (
              <li key={r.name} className="flex items-center gap-2 shrink-0 lg:flex-1 lg:shrink">
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(idx)}
                  className={`w-28 lg:w-full min-h-36 p-3.5 rounded-2xl outline outline-1 outline-offset-[-1px] flex flex-col items-start text-left transition-colors ${
                    isActive ? 'bg-[#0F151B] outline-[#0F151B]' : 'bg-white outline-[#E6E1D8] hover:outline-[#0B6E69]'
                  }`}
                >
                  <span className={`size-10 rounded-full mb-3 ${isActive ? 'bg-[#D9D2C5]' : 'bg-[#E3DED3]'}`} />
                  <span className={`text-sm font-medium leading-5 ${isActive ? 'text-white' : 'text-[#0F151B]'}`}>{r.name}</span>
                  <span className={`mt-1 text-xs ${isActive ? 'text-gray-300' : 'text-[#5A6169]'}`}>{r.verb}</span>
                </button>
                {idx < roles.length - 1 && <ArrowRight className="w-4 h-4 text-[#9AA1A8] shrink-0" />}
              </li>
            );
          })}
        </ol>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
            <div className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wider mb-1.5">Possible responsibility</div>
            <p className="text-[#5A6169] text-xs font-mono uppercase tracking-wide leading-5">{role.responsibility}</p>
          </div>
          <div className="p-5 bg-[#E2EFEC] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#A8D5CC]">
            <div className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wider mb-1.5">UI rule</div>
            <p className="text-[#2B333B] text-xs font-mono uppercase tracking-wide leading-5">{role.rule}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegalAuthority;
