import React from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';

const statuses = [
  {
    pill: 'Supported',
    pillClass: 'bg-[#E2EFEC] outline-[#A8D5CC] text-[#0B6E69]',
    check: true,
    title: 'Capability available',
    body: 'Funding and payout supported for this market and program under the applicable terms.',
  },
  {
    pill: 'Limited',
    pillClass: 'bg-[#FBEFDC] outline-[#F0D2A6] text-[#7A4A12]',
    title: 'Partially available',
    body: 'Some methods, currencies or timing differ — the specific limits are shown.',
  },
  {
    pill: 'Unavailable',
    pillClass: 'bg-[#FBEDEC] outline-[#F1C2BE] text-[#A3302A]',
    title: 'Not available here',
    body: 'An approved alternative route is offered where one exists.',
  },
  {
    pill: 'Source stale',
    pillClass: 'bg-white outline-[#D9D2C5] text-[#2B333B]',
    title: 'Status may be delayed',
    body: 'The last confirmed state is kept and its freshness labelled.',
  },
];

export const PaymentsAvailability: React.FC = () => {
  return (
    <section id="availability" className="bg-[#F6F5F2] pt-16 sm:pt-24">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl sm:rounded-[32px] overflow-hidden bg-[#10161C]">
          <Image
            src="/images/payments-payouts/open-plan-office-markets.webp"
            alt="An open-plan office with teams working across markets"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#10161C]/80 md:bg-transparent md:bg-linear-to-r md:from-[#10161C]/90 md:via-[#10161C]/70 md:to-[#10161C]/40" />

          <div className="relative p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2.5 mb-5 text-[#9ED3C8]">
                <span className="w-4 h-px bg-[#9ED3C8]" />
                <span className="text-xs font-mono uppercase tracking-widest">Availability by market &amp; program</span>
              </div>
              <h2 className="text-white text-[32px] sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] mb-5">
                Supported, limited or unavailable{' '}
                <span className="text-[#9ED3C8]">— said plainly.</span>
              </h2>
              <p className="text-white/80 text-base leading-7 max-w-[480px]">
                Universal currency or country coverage is never claimed. Availability is shown for your
                market and program before you rely on it.
              </p>
            </div>

            <ul className="flex flex-col gap-2.5">
              {statuses.map((s) => (
                <li
                  key={s.pill}
                  className="p-4 sm:px-5 bg-white/90 backdrop-blur-md rounded-2xl flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4"
                >
                  <span
                    className={`w-fit px-2.5 py-0.5 rounded-full outline outline-1 outline-offset-[-1px] text-xs leading-5 inline-flex items-center gap-1 shrink-0 ${s.pillClass}`}
                  >
                    {s.check && <Check className="w-3 h-3" />}
                    {s.pill}
                  </span>
                  <div>
                    <div className="text-[#0F151B] text-sm sm:text-base font-semibold">{s.title}</div>
                    <p className="text-[#5A6169] text-sm leading-5">{s.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentsAvailability;
