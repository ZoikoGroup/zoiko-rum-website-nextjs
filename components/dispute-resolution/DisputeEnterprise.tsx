import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SectionHeader } from '@/components/shared/SectionHeader';

const controls = [
  { title: 'Organization role context', body: 'Requester, engagement owner, budget owner, acceptance authority and dispute contacts shown when relevant.' },
  { title: 'Policy context', body: 'The policy profile affecting routing or evidence is displayed; Policy Engine stays authoritative.' },
  { title: 'Access segregation', body: 'Case participants can differ from general engagement viewers; sensitive evidence is restricted by need.' },
  { title: 'Approval handoff', body: 'Settlement, refund or payment actions needing organizational approval route to Approval Workflows.' },
  { title: 'Audit-ready record', body: 'Source-linked timeline and authorized export through Audit & Reporting.' },
  { title: 'Exception discipline', body: 'No invisible override. Every exception is explicit, permissioned, reasoned and recorded.' },
];

const roles = [
  ['Buyer / requester', 'Own permitted case and evidence.', 'File, respond, submit permitted evidence.', 'No platform/process authority by default.'],
  ['Professional / firm', 'Own permitted case and evidence.', 'Respond; submit permitted evidence.', 'No platform/process authority by default.'],
  ['Org dispute contact', 'Organization-authorized cases per policy.', 'Coordinate evidence where authorized.', 'Manages participation, not platform outcome.'],
  ['Payment approver / finance', 'Payment-state projection as authorized.', 'Acts in the authoritative payment/approval flow.', 'Cannot change dispute evidence or history.'],
  ['Case operations', 'Assigned cases and operational metadata.', 'Request information; manage configured tasks.', 'Limited to the approved operating model.'],
  ['Mediator / external reviewer', 'Only assigned case content permitted by process.', 'Submit process events/outcome as permitted.', 'No broader organization access.'],
  ['Auditor / compliance viewer', 'Read-only authorized records and reports.', 'None.', 'No mutation.'],
  ['System administrator', 'Configuration metadata within scope.', 'No party evidence editing by virtue of role.', 'Changes auditable; no silent case-result edits.'],
];

const headings = ['View', 'Create / submit', 'Decide / administer'];

export const DisputeEnterprise: React.FC = () => {
  return (
    <section id="enterprise" className="relative bg-[#10161C] text-white py-16 sm:py-24 lg:py-32 overflow-hidden">
      <Image
        src="/images/dispute-resolution/glass-meeting-room.webp"
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[#3B413F]/60" />

      <div className="relative max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          dark
          eyebrow="Enterprise governance"
          title="Authority, policy and"
          accent="access — kept explicit."
          aside={
            <Link
              href="/enterprises"
              className="min-h-11 px-5 bg-white hover:bg-stone-100 text-[#0F151B] text-base font-medium rounded-[10px] inline-flex items-center transition-colors"
            >
              Enterprise Access
            </Link>
          }
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {controls.map((c) => (
            <div key={c.title} className="p-5 bg-[#1C252D]/90 backdrop-blur-sm rounded-2xl outline outline-1 outline-offset-[-1px] outline-white/10">
              <h3 className="text-white text-base font-semibold mb-2">{c.title}</h3>
              <p className="text-gray-400 text-sm leading-6">{c.body}</p>
            </div>
          ))}
        </div>

        {/* Roles table */}
        <div className="mt-8 bg-[#1C252D]/95 backdrop-blur-sm rounded-3xl outline outline-1 outline-offset-[-1px] outline-white/10 overflow-hidden">
          <h3 className="px-5 pt-6 pb-4 text-white text-lg font-semibold">Roles, permissions &amp; separation of duties</h3>

          {/* Mobile: stacked role cards */}
          <ul className="lg:hidden divide-y divide-white/10">
            {roles.map(([role, ...cells]) => (
              <li key={role} className="px-5 py-4 flex flex-col gap-2 text-sm">
                <span className="text-white font-semibold">{role}</span>
                {cells.map((cell, i) => (
                  <div key={headings[i]}>
                    <div className="text-gray-500 text-[10px] font-mono uppercase tracking-wider mb-0.5">{headings[i]}</div>
                    <p className={`leading-6 ${i === 2 ? 'text-[#E8C26E]' : 'text-gray-300'}`}>{cell}</p>
                  </div>
                ))}
              </li>
            ))}
          </ul>

          {/* Tablet & desktop: table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-gray-400 text-[11px] font-mono uppercase tracking-wider">
                  <th className="px-5 py-3 font-normal">Role</th>
                  {headings.map((h) => (
                    <th key={h} className="px-5 py-3 font-normal">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {roles.map(([role, view, create, decide]) => (
                  <tr key={role}>
                    <td className="px-5 py-3.5 text-white font-semibold whitespace-nowrap">{role}</td>
                    <td className="px-5 py-3.5 text-gray-300">{view}</td>
                    <td className="px-5 py-3.5 text-gray-300">{create}</td>
                    <td className="px-5 py-3.5 text-[#E8C26E]">{decide}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DisputeEnterprise;
