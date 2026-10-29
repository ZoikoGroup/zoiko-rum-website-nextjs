'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SectionHeader } from '@/components/shared/SectionHeader';

const teams = [
  { label: 'General Counsel / Legal leadership', avatar: 'avatar-general-counsel', quote: 'Bring external expertise into a clearer, governed engagement path.' },
  { label: 'Legal Operations', avatar: 'avatar-legal-ops', quote: 'Standardize intake, requirements and approvals across external engagements.' },
  { label: 'Compliance / Risk', avatar: 'avatar-compliance', quote: 'See which requirements apply and whether they were met — with the source.' },
  { label: 'Privacy / Data Protection', avatar: 'avatar-privacy', quote: 'Keep confidential matter facts out of general fields by design.' },
  { label: 'Regulatory / Ethics', avatar: 'avatar-regulatory', quote: 'Make jurisdiction and eligibility context explicit — never assumed.' },
  { label: 'Business requester', avatar: 'avatar-business-requester', quote: 'Request the expertise you need without guessing who must approve it.' },
];

export const LegalTeams: React.FC = () => {
  const [active, setActive] = useState(0);
  const team = teams[active];

  return (
    <section id="teams" className="bg-[#F6F5F2] pb-16 sm:pb-24">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Teams & jobs" title="Built for every team" accent="that answers for the engagement." />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          {/* Team selector */}
          <div className="lg:col-span-4 flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
            {teams.map((t, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={t.label}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(idx)}
                  className={`min-h-14 p-2.5 pr-4 rounded-2xl flex items-center gap-3.5 text-left shrink-0 transition-colors ${
                    isActive ? 'bg-[#0F151B] text-white' : 'text-[#0F151B] hover:bg-white/70'
                  }`}
                >
                  <span className="relative size-11 rounded-full overflow-hidden bg-stone-300 shrink-0">
                    <Image src={`/images/legal-compliance/${t.avatar}.webp`} alt="" fill className="object-cover" sizes="44px" />
                  </span>
                  <span className="text-base font-medium whitespace-nowrap">{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* Team panel */}
          <div className="lg:col-span-8 bg-white rounded-[30px] outline outline-1 outline-offset-[-1px] outline-[#0F151B]/[0.07] overflow-hidden grid grid-cols-1 md:grid-cols-2">
            <div className="relative h-64 md:h-auto md:min-h-[420px] bg-stone-300">
              <Image
                src="/images/legal-compliance/team-legal-leadership.webp"
                alt="A legal team reviewing an engagement in an office"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-6 sm:p-8 flex flex-col justify-center gap-4">
              <div className="flex items-center gap-2.5 text-[#0B6E69]">
                <span className="w-4 h-px bg-[#0B6E69]" />
                <span className="text-xs font-mono uppercase tracking-widest">{team.label}</span>
              </div>
              <p className="text-[#0F151B] text-xl sm:text-2xl font-medium leading-8">&ldquo;{team.quote}&rdquo;</p>
              <Link
                href="/request-demo"
                className="w-fit min-h-11 px-5 bg-[#0F151B] hover:bg-[#1E2730] text-white text-base font-medium rounded-[10px] inline-flex items-center transition-colors"
              >
                Request a Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegalTeams;
