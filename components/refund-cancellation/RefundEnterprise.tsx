import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SectionHeader } from '@/components/shared/SectionHeader';

const controls = [
  { title: 'Policy profile', body: 'Organization-specific rules where supported, with name/version and evaluation result.' },
  { title: 'Authority', body: 'Requester, approver, budget owner and acceptance authority can be distinct.' },
  { title: 'Thresholds & routing', body: 'Only from the approved policy service — never hard-coded thresholds.' },
  { title: 'Exceptions', body: 'Permissioned, reasoned and badged — never a hidden override.' },
  { title: 'Separation of duties', body: 'High-impact actors cannot self-approve where policy forbids.' },
  { title: 'Evidence', body: 'Material decisions and changes retained in an audit timeline.' },
  { title: 'Reporting', body: 'Deep link to Audit & Reporting — no duplicate reporting engine.' },
  { title: 'Data as of', body: 'Every preview shows when its state was read.' },
];

const headings = ['Can view', 'Can request', 'Approve / authorize', 'Execute / administer'];

const roles = [
  ['Buyer requester', 'Own engagement + material states', 'Yes, if permitted', 'Not by default', 'No provider admin'],
  ['Buyer approver / budget owner', 'Engagement + decision packet', 'If policy allows', 'Yes, within authority', 'No provider override'],
  ['Professional / firm member', 'Own professional-side states', 'Where supported', 'Acknowledge / respond only', 'No buyer refund authorization'],
  ['Organization admin', 'Org-visible engagements per role', 'Per policy', 'Only if assigned authority', 'Configuration if permitted'],
  ['Finance / payment ops', 'Payment/reference data within duty', 'Operational initiation', 'Only if explicitly assigned', 'Execute/retry with audit'],
  ['Support', 'Minimum necessary view', 'Assist where allowed', 'No hidden financial authorization', 'Recorded support actions only'],
  ['Auditor / viewer', 'Read-only evidence', 'No', 'No', 'No'],
];

export const RefundEnterprise: React.FC = () => {
  return (
    <section id="enterprise" className="relative bg-[#10161C] text-white py-16 sm:py-24 lg:py-32 overflow-hidden">
      <Image src="/images/refund-cancellation/glass-meeting-room.webp" alt="" fill className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-[#3B413F]/60" />

      <div className="relative max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          dark
          eyebrow="Enterprise controls"
          title="Authority, policy and exceptions —"
          accent="on the record."
          aside={
            <Link
              href="/enterprises"
              className="min-h-11 px-5 bg-white hover:bg-stone-100 text-[#0F151B] text-base font-medium rounded-[10px] inline-flex items-center transition-colors"
            >
              Enterprise Access
            </Link>
          }
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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

          {/* Mobile & tablet: stacked role cards */}
          <ul className="lg:hidden divide-y divide-white/10">
            {roles.map(([role, ...cells]) => (
              <li key={role} className="px-5 py-4 flex flex-col gap-2 text-sm">
                <span className="text-white font-semibold">{role}</span>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                  {cells.map((cell, i) => (
                    <div key={headings[i]}>
                      <dt className="text-gray-500 text-[10px] font-mono uppercase tracking-wider mb-0.5">{headings[i]}</dt>
                      <dd className={`leading-6 ${i === 3 ? 'text-[#E8C26E]' : 'text-gray-300'}`}>{cell}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>

          {/* Desktop: table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead>
                <tr className="text-gray-400 text-[11px] font-mono uppercase tracking-wider">
                  <th className="px-5 py-3 font-normal">Role</th>
                  {headings.map((h) => (
                    <th key={h} className="px-5 py-3 font-normal">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {roles.map(([role, ...cells]) => (
                  <tr key={role}>
                    <td className="px-5 py-3.5 text-white font-semibold">{role}</td>
                    {cells.map((cell, i) => (
                      <td key={headings[i]} className={`px-5 py-3.5 ${i === 3 ? 'text-[#E8C26E]' : 'text-gray-300'}`}>
                        {cell}
                      </td>
                    ))}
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

export default RefundEnterprise;
