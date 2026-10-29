import React from 'react';
import Link from 'next/link';
import { SectionHeader } from '@/components/shared/SectionHeader';

const projection = [
  ['Policy profile', 'Regulated Advisory'],
  ['Funding', 'Required before delivery'],
  ['Acceptance authority', 'Engagement Owner'],
  ['Release approval', 'Finance + Legal'],
  ['Dispute hold', 'Blocks release'],
  ['Exception', 'Requires Legal review'],
  ['Audit event', 'Required'],
];

const controls = [
  { title: 'Funding authority', body: 'Define which roles can initiate or approve funding, from organizational authority configuration.' },
  { title: 'Acceptance authority', body: 'Separate from payment authority. The authorized accepter is always explicit.' },
  { title: 'Release approval', body: 'Consumes the Approval Workflows outcome — never an ad hoc button.' },
  { title: 'Separation of duties', body: 'Prevent one actor from creating terms, accepting delivery and authorizing release when policy requires.' },
  { title: 'Threshold rules', body: 'Policy Engine decides whether extra controls apply; this page only explains their effect.' },
  { title: 'Portfolio evidence', body: 'Payment-protection events feed Audit & Reporting for cross-engagement review.' },
];

const roles = [
  ['Buyer / Requester', 'View payment-protection state for owned engagements; initiate funding where authorized.', 'Cannot accept milestones or release funds unless separately authorized.'],
  ['Acceptance Authority', 'Review the deliverable and record acceptance or a change request.', 'Acceptance is not automatically provider execution.'],
  ['Finance / Budget Owner', 'View or approve funding or release steps where policy grants authority.', 'Cannot change contract scope by acting on payment.'],
  ['Procurement / Org Admin', 'Review policy/approval state; manage organization settings where authorized.', 'Cannot see sensitive provider data without need and permission.'],
  ['Professional / Firm Member', 'View funding, release and hold status for the engagement; access the payout route.', 'Cannot override buyer acceptance, policy or holds.'],
  ['Support Agent', 'View support-safe diagnostic state and route the issue.', 'Cannot change money state without controlled operational authority.'],
  ['Dispute Reviewer', 'View dispute-relevant payment state and evidence per process.', 'Cannot alter unrelated engagement or payment facts.'],
  ['Auditor / Viewer', 'Read-only review and export according to scope.', 'No operational state changes.'],
];

export const EscrowEnterprise: React.FC = () => {
  return (
    <section id="enterprise" className="bg-[#0F151B] text-white py-24 sm:py-32">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          dark
          eyebrow="Enterprise controls & authority"
          title="Govern who funds, accepts"
          accent="and approves release."
          aside="Payment authority, acceptance authority and release approval stay separate — and every exception is recorded."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Projection card */}
          <div className="lg:col-span-5 p-5 sm:p-6 bg-[#151D24] rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#26313A]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <span className="text-gray-400 text-[11px] font-mono uppercase tracking-wider">
                Enterprise payment control · Projection
              </span>
              <span className="px-1.5 py-0.5 bg-[#2A2414] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#6B5520] text-[#E2B26B] text-[10px] font-mono uppercase tracking-wide">
                Example
              </span>
            </div>
            <div className="divide-y divide-[#26313A]">
              {projection.map(([label, value]) => (
                <div key={label} className="py-3.5 flex items-center justify-between gap-3 text-sm">
                  <span className="text-gray-300">{label}</span>
                  <span className="text-white font-medium text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Control cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {controls.map((c) => (
              <div key={c.title} className="p-5 bg-[#151D24] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#26313A]">
                <h3 className="text-white text-base font-semibold mb-2">{c.title}</h3>
                <p className="text-gray-400 text-sm leading-6">{c.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Roles & permissions table */}
        <div className="mt-8 bg-[#151D24] rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#26313A] overflow-hidden">
          <h3 className="px-5 pt-6 pb-4 text-white text-lg font-semibold">Roles &amp; permissions</h3>

          {/* Mobile: stacked role cards */}
          <ul className="md:hidden divide-y divide-[#26313A]">
            {roles.map(([role, allowed, notImplied]) => (
              <li key={role} className="px-5 py-4 flex flex-col gap-2 text-sm">
                <span className="text-white font-semibold">{role}</span>
                <div>
                  <div className="text-gray-500 text-[10px] font-mono uppercase tracking-wider mb-0.5">Typical allowed actions</div>
                  <p className="text-gray-300 leading-6">{allowed}</p>
                </div>
                <div>
                  <div className="text-gray-500 text-[10px] font-mono uppercase tracking-wider mb-0.5">Explicitly not implied</div>
                  <p className="text-[#E8C26E] leading-6">{notImplied}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Tablet & desktop: table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="text-gray-400 text-[11px] font-mono uppercase tracking-wider">
                  <th className="px-5 py-3 font-normal">Role</th>
                  <th className="px-5 py-3 font-normal">Typical allowed actions</th>
                  <th className="px-5 py-3 font-normal">Explicitly not implied</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#26313A]">
                {roles.map(([role, allowed, notImplied]) => (
                  <tr key={role}>
                    <td className="px-5 py-3.5 text-white font-semibold whitespace-nowrap">{role}</td>
                    <td className="px-5 py-3.5 text-gray-300">{allowed}</td>
                    <td className="px-5 py-3.5 text-[#E8C26E]">{notImplied}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/enterprises"
            className="min-h-11 px-5 bg-white hover:bg-stone-100 text-[#0F151B] text-base font-medium rounded-[10px] inline-flex items-center transition-colors"
          >
            Enterprise Access
          </Link>
          <Link
            href="/contracts-and-controls"
            className="min-h-11 px-5 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-gray-600 hover:bg-white/5 text-white text-base inline-flex items-center transition-colors"
          >
            Explore Enterprise Controls
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EscrowEnterprise;
