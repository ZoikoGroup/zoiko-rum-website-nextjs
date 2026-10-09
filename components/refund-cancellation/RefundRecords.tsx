import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const records = [
  { title: 'Request record', body: 'Who requested, when, reason category, affected scope and exact object/version references.' },
  { title: 'Evaluation record', body: 'Policy/config version, authoritative state references, eligibility, requirements, blockers and evaluated timestamp.' },
  { title: 'Authorization record', body: 'Approvals, acknowledgements, exceptions and actor authority.' },
  { title: 'Execution record', body: 'Cancellation transition, refund instruction, provider/payment references, retry and failure events.' },
  { title: 'Outcome record', body: 'Final engagement, payment, payout and refund states; completion time; dispute/audit links.' },
  { title: 'Privacy controls', body: 'Field-level access, retention, jurisdiction/program restrictions and export permissions.' },
];

export const RefundRecords: React.FC = () => {
  return (
    <section id="records" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Records & evidence"
          title="A durable record,"
          accent="request to outcome."
          aside={
            <Link href="/audit-and-reporting" className="inline-flex items-center gap-2 text-[#0F151B] font-medium hover:text-[#0B6E69] transition-colors">
              View record <ArrowRight className="w-4 h-4 text-[#0B6E69]" />
            </Link>
          }
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-72 sm:min-h-96 rounded-3xl sm:rounded-[28px] overflow-hidden bg-stone-300">
            <Image
              src="/images/refund-cancellation/record-laptop.webp"
              alt="A record open on a laptop on a desk"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <ol className="lg:col-span-7">
            {records.map((r, idx) => (
              <li key={r.title} className="relative pl-10 pb-6 last:pb-0">
                {idx < records.length - 1 && <span className="absolute left-[10px] top-6 bottom-0 w-px bg-[#D9D2C5]" />}
                <span className="absolute left-0 top-0.5 size-[22px] rounded-full border-2 border-[#0B6E69] bg-white" />
                <h3 className="text-[#0F151B] text-lg font-medium">{r.title}</h3>
                <p className="mt-1 text-[#5A6169] text-sm leading-6">{r.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default RefundRecords;
