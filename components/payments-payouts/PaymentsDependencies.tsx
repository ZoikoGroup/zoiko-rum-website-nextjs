import React from 'react';
import Image from 'next/image';
import { Lock, Scale, RotateCcw, X, FileText, Check, Filter } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const dependencies = [
  { icon: Lock, title: 'Active payment hold', body: 'Hold status, scope where allowed, reason category and next action. No invented adjudication.', owner: 'Payment Protection' },
  { icon: Scale, title: 'Active dispute', body: 'Dispute-linked payment restriction, routed to Dispute Resolution.', owner: 'Dispute Resolution' },
  { icon: RotateCcw, title: 'Refund requested / pending', body: 'Refund state and affected amount when available; contradictory payout actions disabled.', owner: 'Refund & Cancellation' },
  { icon: X, title: 'Cancellation', body: 'Effect on payment only when an authoritative rule or result exists.', owner: 'Refund & Cancellation' },
  { icon: FileText, title: 'Change order', body: 'Re-evaluates version-bound release and payment eligibility.', owner: 'Contracts / milestone' },
  { icon: Check, title: 'Approval pending', body: 'Shows the approval dependency — routing is not rebuilt here.', owner: 'Approval Workflows' },
  { icon: Filter, title: 'Policy blocked', body: 'Shows the policy decision reference; never overrides it.', owner: 'Policy Engine' },
];

export const PaymentsDependencies: React.FC = () => {
  return (
    <section id="dependencies" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="What can affect progress" title="Every dependency," accent="and who owns it." />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="relative h-72 sm:h-[340px] rounded-3xl overflow-hidden bg-stone-300">
              <Image
                src="/images/payments-payouts/professional-reviewing-dependencies.webp"
                alt="A professional reviewing payment dependencies at a laptop"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <div className="p-5 bg-[#10161C] rounded-2xl">
              <div className="text-[#E2B26B] text-[11px] font-mono uppercase tracking-wider mb-2">No-timeout rule</div>
              <p className="text-white text-sm leading-6">
                No timeout implies acceptance, release, refund, cancellation, dispute resolution or payout
                completion — unless governing terms and the authoritative system explicitly support it and
                it was disclosed before commitment.
              </p>
            </div>
          </div>

          <ul className="lg:col-span-8 flex flex-col gap-2">
            {dependencies.map(({ icon: Icon, ...d }) => (
              <li
                key={d.title}
                className="px-4 sm:px-5 py-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] grid grid-cols-[40px_1fr] sm:grid-cols-[40px_180px_1fr] xl:grid-cols-[40px_180px_1fr_170px] gap-x-4 gap-y-1 items-center"
              >
                <span className="size-10 bg-[#E2EFEC] rounded-xl flex items-center justify-center row-span-3 sm:row-span-2 xl:row-span-1 self-start sm:self-center">
                  <Icon className="w-4 h-4 text-[#0B6E69]" strokeWidth={1.6} />
                </span>
                <span className="text-[#0F151B] text-sm sm:text-base font-medium">{d.title}</span>
                <span className="text-[#5A6169] text-sm leading-6">{d.body}</span>
                <span className="sm:col-start-3 xl:col-start-auto text-[#2B333B] text-[11px] font-mono xl:text-right">{d.owner}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default PaymentsDependencies;
