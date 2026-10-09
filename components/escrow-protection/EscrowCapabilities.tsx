import React from 'react';
import { ArrowRight, Flag, SquareCheck, TriangleAlert, Layers } from 'lucide-react';

const capabilities = [
  {
    icon: Flag,
    title: 'Milestone-linked funding',
    body: 'Connect funding to defined work rather than a generic checkout.',
    chip: 'Milestone 2 · Funded',
    chipClass: 'bg-[#E2EFEC] outline-[#A8D5CC] text-[#0B6E69]',
    link: 'See funding workspace',
    href: '#workspace',
  },
  {
    icon: SquareCheck,
    title: 'Controlled release',
    body: 'Release can depend on acceptance, approvals and applicable conditions.',
    chip: '5 of 6 conditions met',
    chipClass: 'bg-[#FBEFDC] outline-[#F0D2A6] text-[#7A4A12]',
    link: 'See release conditions',
    href: '#release-conditions',
  },
  {
    icon: TriangleAlert,
    title: 'Visible holds',
    body: 'When a hold or dispute affects payment state, it is shown explicitly.',
    chip: 'Hold · Dispute',
    chipClass: 'bg-[#FBEDEC] outline-[#F1C2BE] text-[#A3302A]',
    link: 'Understand holds',
    href: '#holds',
  },
  {
    icon: Layers,
    title: 'Traceable record',
    body: 'Funding, releases, holds, refunds and provider references can stay connected to the engagement where applicable.',
    chip: 'Funding → Review → Release',
    chipClass: 'bg-white outline-[#E6E1D8] text-[#5A6169]',
    link: 'See the payment record',
    href: '#record',
  },
];

export const EscrowCapabilities: React.FC = () => {
  return (
    <section className="bg-[#F6F5F2] pt-12 pb-20">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {capabilities.map(({ icon: Icon, ...item }) => (
            <div
              key={item.title}
              className="p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] flex flex-col"
            >
              <div className="size-11 bg-[#E2EFEC] rounded-xl flex items-center justify-center mb-3">
                <Icon className="w-5 h-5 text-[#0B6E69]" strokeWidth={1.6} />
              </div>
              <h3 className="text-[#0F151B] text-lg font-semibold leading-7 mb-2">{item.title}</h3>
              <p className="text-[#5A6169] text-sm leading-5 flex-1">{item.body}</p>
              <div className="mt-5 pt-3 border-t border-[#E6E1D8]">
                <span
                  className={`inline-flex px-2.5 py-0.5 rounded-full outline outline-1 outline-offset-[-1px] text-xs leading-5 ${item.chipClass}`}
                >
                  {item.chip}
                </span>
              </div>
              <a
                href={item.href}
                className="mt-4 inline-flex items-center gap-1.5 text-[#0B6E69] text-sm font-medium hover:underline"
              >
                {item.link}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EscrowCapabilities;
