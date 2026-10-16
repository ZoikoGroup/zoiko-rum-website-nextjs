import React from 'react';
import Image from 'next/image';
import { SectionHeader } from '@/components/shared/SectionHeader';

const rows = [
  ['Agreement/SOW version', 'Always shows the current authoritative version and state.'],
  ['Scope linkage', 'Need, deliverables/milestones and agreement stay connected where supported.'],
  ['Change request', 'Material changes create a new version/change event.'],
  ['Re-evaluation', 'Can trigger requirement/policy/approval re-evaluation before execution.'],
  ['Signatures', 'Source-linked signature and execution state.'],
  ['Evidence', 'Versions, approvals and changes stay auditable through source domains.'],
];

export const LegalContracts: React.FC = () => {
  return (
    <section id="contracts" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Contracts, scope & change" title="History is added to," accent="never overwritten." />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Version stack */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="p-4 sm:p-5 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] flex items-center gap-4">
              <span className="size-14 sm:size-16 rounded-2xl bg-[#EFEDE7] text-[#5A6169] text-xl font-medium flex items-center justify-center shrink-0">v2</span>
              <div>
                <div className="text-[#0F151B] text-base font-semibold">Agreement v2</div>
                <div className="text-[#5A6169] text-sm">Executed · approvals bound to v2</div>
                <span className="mt-2 inline-flex px-2 py-0.5 rounded-full outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#2B333B] text-xs">
                  Historical
                </span>
              </div>
            </div>

            <div className="my-3 ml-8 pl-5 border-l-2 border-dashed border-[#E2B26B]/60 text-[#4A3208] text-sm py-1.5">
              Material scope change requested → new version created, prior history kept.
            </div>

            <div className="p-4 sm:p-5 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] flex items-center gap-4">
              <span className="size-14 sm:size-16 rounded-2xl bg-[#0B6E69] text-white text-xl font-medium flex items-center justify-center shrink-0">v3</span>
              <div>
                <div className="text-[#0F151B] text-base font-semibold">Agreement v3</div>
                <div className="text-[#5A6169] text-sm">Draft · requirement and policy re-evaluation triggered</div>
                <span className="mt-2 inline-flex px-2 py-0.5 rounded-full bg-[#FBEFDC] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-xs">
                  Reapproval required
                </span>
              </div>
            </div>

            <div className="mt-3 relative min-h-56 rounded-3xl overflow-hidden bg-[#10161C] flex items-end">
              <Image
                src="/images/legal-compliance/agreement-versions-desk.webp"
                alt="Agreement versions reviewed at a desk"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#10161C]/80 via-[#10161C]/20 to-transparent" />
              <div className="relative p-5">
                <div className="text-white text-lg font-medium">Signatures</div>
                <p className="text-white/85 text-sm">Source-linked execution state — no local signing simulation.</p>
              </div>
            </div>
          </div>

          {/* Rules table */}
          <dl className="lg:col-span-5 border-t-2 border-[#0F151B] divide-y divide-[#E6E1D8] border-b border-b-[#E6E1D8]">
            {rows.map(([label, body]) => (
              <div key={label} className="py-4 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 sm:gap-4">
                <dt className="text-[#0F151B] text-sm font-semibold">{label}</dt>
                <dd className="text-[#2B333B] text-sm leading-5">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default LegalContracts;
