import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SectionHeader } from '@/components/shared/SectionHeader';

const events = [
  { title: 'Funding event', body: 'Confirmed, pending or failed funding; milestone/version link, timestamp and provider reference where permitted.', access: 'By role' },
  { title: 'Release eligibility event', body: 'Which source conditions were satisfied or blocked at evaluation time.', access: 'Engagement roles' },
  { title: 'Release command / outcome', body: 'Initiation and the provider-confirmed outcome where applicable.', access: 'Role-restricted' },
  { title: 'Hold event', body: 'Reason category, source owner, start and end state.', access: 'Minimized by audience' },
  { title: 'Refund event', body: 'Owning workflow reference and provider outcome where applicable.', access: 'Role-restricted' },
  { title: 'Dispute linkage', body: 'Dispute identifier and state link — without duplicating evidence.', access: 'Permission-dependent' },
  { title: 'Terms / mechanism version', body: 'Which market/payment terms and mechanism configuration applied.', access: 'Legal / finance / admin' },
  { title: 'Audit event', body: 'Who or what caused important transitions, and when.', access: 'Audit & Reporting' },
];

export const EscrowRecord: React.FC = () => {
  return (
    <section id="record" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Payment record & engagement evidence"
          title="What remains"
          accent="after funds move."
          aside={
            <Link
              href="/audit-and-reporting"
              className="min-h-11 px-5 bg-[#0F151B] hover:bg-[#1E2730] text-white text-base rounded-[10px] inline-flex items-center transition-colors"
            >
              Explore engagement records
            </Link>
          }
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Event timeline */}
          <ol className="lg:col-span-7 p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
            {events.map((e, idx) => (
              <li key={e.title} className="relative pl-9 pb-5 last:pb-0">
                {idx < events.length - 1 && (
                  <span className="absolute left-[9px] top-6 bottom-0 w-px bg-[#E6D7C6]" />
                )}
                <span className="absolute left-0 top-0.5 size-5 rounded-full border-2 border-[#0B6E69] bg-white" />
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-[#0F151B] text-base font-medium">{e.title}</h3>
                  <span className="px-2 py-0.5 bg-white rounded-md outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] text-[#5A6169] text-[11px] font-mono">
                    {e.access}
                  </span>
                </div>
                <p className="mt-1 text-[#5A6169] text-sm leading-6">{e.body}</p>
              </li>
            ))}
          </ol>

          {/* Photo + data minimization */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative h-72 sm:h-[300px] rounded-3xl overflow-hidden bg-stone-300">
              <Image
                src="/images/escrow-protection/engagement-record-laptop.webp"
                alt="A laptop on a desk showing an engagement record"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
            <div className="p-5 bg-[#E2EFEC] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#A8D5CC]">
              <div className="text-[#0B6E69] text-[11px] font-mono uppercase tracking-wider mb-2">Data minimization</div>
              <p className="text-[#0F3B38] text-sm sm:text-base leading-6">
                No full bank or card data, unmasked provider tokens, internal fraud signals,
                confidential legal notes or personal identity data — just because they relate to
                payment operations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EscrowRecord;
