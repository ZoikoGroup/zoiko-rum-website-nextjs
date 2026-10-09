import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const disclosure = [
  ['Amount', 'Authoritative engagement/payment amount and currency.', '[Authoritative value]'],
  ['Platform fee', 'Only the approved current value and responsible party; otherwise omitted.', '[Approved value or omitted]'],
  ['Provider fee', 'Only if applicable and source-backed, with the provider role if approved.', '[If applicable]'],
  ['Payout fee', 'Only if applicable to the professional, disclosed before commitment where required.', '[If applicable]'],
  ['FX / conversion', 'Rate, spread, source and timestamp only when conversion is actually performed.', '[Only when converting]'],
  ['Tax / withholding', 'Configured amounts/basis and responsible party only — no tax advice.', '[Configured basis]'],
  ['Net amount', 'Calculated only from authoritative lines; unknown fees or taxes are never treated as zero.', '[From authoritative lines]'],
  ['Terms', 'Link to the applicable payment/program terms and Fees & Billing.', 'Payment terms v[n]'],
  ['Market availability', 'Supported, limited or unavailable for this payment capability.', '[Market state]'],
];

export const PaymentsFees: React.FC = () => {
  return (
    <section id="fees" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Fees, currency, tax & provider"
          title="Known before you commit"
          accent="— never a surprise after."
          aside={
            <Link href="/contact" className="inline-flex items-center gap-2 text-[#0F151B] font-medium hover:text-[#0B6E69] transition-colors">
              Fees &amp; Billing <ArrowRight className="w-4 h-4 text-[#0B6E69]" />
            </Link>
          }
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Photo with note */}
          <div className="lg:col-span-5 relative min-h-[460px] sm:min-h-[560px] rounded-3xl sm:rounded-[32px] overflow-hidden bg-stone-300">
            <Image
              src="/images/payments-payouts/payment-terms-lounge.webp"
              alt="A professional reviewing payment terms in a lounge"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <div className="absolute left-3 right-3 bottom-3 sm:left-5 sm:right-5 sm:bottom-5 p-5 bg-white/90 backdrop-blur-md rounded-2xl">
              <div className="text-[#0B6E69] text-[11px] font-mono uppercase tracking-wider mb-2">Before a paid action</div>
              <p className="text-[#0F151B] text-sm sm:text-base leading-6">
                You see the applicable amount, known fees, currency, mechanism/provider role where required,
                and relevant terms. Unknown values are never hidden behind a post-commitment surprise.
              </p>
            </div>
          </div>

          {/* Disclosure component */}
          <div className="lg:col-span-7 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] overflow-hidden">
            <div className="px-5 sm:px-6 py-4 bg-[#F6F5F2] border-b border-[#E6E1D8] flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0F151B] text-base font-semibold">Disclosure component</h3>
              <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
                Values from authoritative configuration
              </span>
            </div>
            <dl className="divide-y divide-[#E6E1D8]">
              {disclosure.map(([label, body, value]) => (
                <div key={label} className="px-5 sm:px-6 py-4 grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-1 sm:gap-5">
                  <dt className="text-[#0F151B] text-sm font-medium">{label}</dt>
                  <dd>
                    <p className="text-[#2B333B] text-sm leading-6">{body}</p>
                    <p className="text-[#5A6169] text-xs font-mono">{value}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentsFees;
