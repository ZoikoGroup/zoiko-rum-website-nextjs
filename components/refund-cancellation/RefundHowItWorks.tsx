import React from 'react';
import Image from 'next/image';
import { SectionHeader } from '@/components/shared/SectionHeader';

const stages = [
  { title: 'Request the change', body: 'Choose the affected engagement and explain what you want to stop or review.', ui: 'Cancellation Request panel' },
  { title: 'Evaluate current state', body: 'ZoikoRum reads the approved policy and authoritative contract, work, payment, approval and dispute states.', ui: 'Evaluation summary' },
  { title: 'Review the impact', body: 'See what would change before committing: obligations, milestones, money, payout and record effects.', ui: 'Impact Preview' },
  { title: 'Complete required authority', body: 'Where policy requires it, obtain approval or acknowledgement from the correct actor.', ui: 'Approval / acknowledgement rail' },
  { title: 'Execute approved actions', body: 'Authorized services update the engagement and process supported financial actions.', ui: 'Execution status timeline' },
  { title: 'Retain the record', body: 'A durable record of request, decision, state changes and payment references.', ui: 'Outcome record / audit link' },
];

export const RefundHowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How refund & cancellation works"
          title="Six governed stages."
          accent="No surprises."
          aside={
            <a
              href="#request"
              className="min-h-11 px-5 bg-[#0F151B] hover:bg-[#1E2730] text-white text-base font-medium rounded-[10px] inline-flex items-center transition-colors"
            >
              Start a request
            </a>
          }
        />

        <div className="mt-8 sm:mt-10 pt-9 bg-[#E3DED3] rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] overflow-hidden">
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E6E1D8]">
            {stages.map((s, idx) => (
              <li key={s.title} className="p-6 sm:p-8 bg-[#F6F5F2] flex flex-col">
                <div className="text-[#0B6E69] text-4xl sm:text-5xl font-semibold leading-none">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="mt-4 text-[#0F151B] text-xl font-medium">{s.title}</h3>
                <p className="mt-2.5 text-[#5A6169] text-base leading-6 flex-1">{s.body}</p>
                <span className="mt-5 w-fit px-2 py-1 bg-white rounded-md outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#2B333B] text-xs font-mono">
                  {s.ui}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-5 relative min-h-72 sm:min-h-80 rounded-3xl sm:rounded-[32px] overflow-hidden bg-[#10161C] flex items-end">
          <Image
            src="/images/refund-cancellation/team-reviewing-impact.webp"
            alt="A team reviewing the impact of an engagement change"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#10161C]/70 md:bg-transparent md:bg-linear-to-r md:from-[#10161C]/85 md:via-[#10161C]/30 md:to-transparent" />
          <div className="relative p-6 sm:p-10 max-w-[620px]">
            <div className="text-[#9ED3C8] text-xs font-mono uppercase tracking-wider mb-3">Decision clarity</div>
            <p className="text-white text-lg sm:text-xl font-medium leading-7">
              See the impact before you commit — and know who decides next.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RefundHowItWorks;
