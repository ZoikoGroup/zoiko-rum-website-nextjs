import React from 'react';
import Link from 'next/link';
import { ArrowRight, Scale, Lock, FileText, Shield, KeyRound } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const owners = [
  {
    icon: Scale,
    title: 'Contested delivery or acceptance',
    body: 'Request preserved, routed to dispute; resulting hold/resolution consumed.',
    owner: 'Dispute Resolution',
    link: 'Open dispute',
    href: '/dispute-resolution',
  },
  {
    icon: Lock,
    title: 'Payment execution or error',
    body: 'Payment reference and support route — never relabelled as a policy denial.',
    owner: 'Payment Support',
    link: 'Get payment help',
    href: '/contact',
  },
  {
    icon: FileText,
    title: 'Legal entitlement questions',
    body: 'Approved term reference and product state — no legal advice.',
    owner: 'Applicable terms',
    link: 'View terms',
    href: '/contact',
  },
  {
    icon: Shield,
    title: 'Fraud or safety concern',
    body: 'Routed to Trust & Safety with relevant evidence preserved.',
    owner: 'Trust & Safety',
    link: 'Report a concern',
    href: '/contact',
  },
  {
    icon: KeyRound,
    title: 'Organization exception',
    body: 'An explicit exception/approval route where supported.',
    owner: 'Policy / Approval Workflow',
    link: 'Request exception',
    href: '/approval-workflows',
  },
];

export const RefundBoundaries: React.FC = () => {
  return (
    <section id="boundaries" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Dispute, support & legal boundaries" title="The right owner" accent="for every situation." />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
          {owners.map(({ icon: Icon, ...o }) => (
            <div key={o.title} className="p-5 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] flex flex-col">
              <span className="size-10 bg-[#E2EFEC] rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-4 h-4 text-[#0B6E69]" strokeWidth={1.6} />
              </span>
              <h3 className="text-[#0F151B] text-base font-semibold leading-6">{o.title}</h3>
              <p className="mt-2 text-[#5A6169] text-sm leading-6">{o.body}</p>
              <p className="mt-2 text-[#2B333B] text-[11px] font-mono flex-1">{o.owner}</p>
              <Link
                href={o.href}
                className="mt-5 inline-flex items-center gap-1.5 text-[#0B6E69] text-sm font-medium hover:underline"
              >
                {o.link}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RefundBoundaries;
