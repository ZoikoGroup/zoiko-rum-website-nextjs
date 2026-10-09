import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const cards = [
  {
    title: 'Connected to the engagement',
    body: 'Payment progression follows the relevant contract, milestone, acceptance, approval, hold and dispute state.',
    link: 'Why this state?',
    href: '#dependencies',
    src: '/images/payments-payouts/milestone-review-laptop.webp',
    alt: 'A milestone review open on a laptop',
  },
  {
    title: 'Clear on both sides',
    body: 'Buyers see funding and release status; professionals see payout status — without having to infer one from the other.',
    link: 'See the payout workspace',
    href: '#professional-payout',
    src: '/images/payments-payouts/buyer-professional-status.webp',
    alt: 'A buyer and a professional each checking status',
  },
  {
    title: 'A record remains',
    body: 'Material payment events and provider references, where applicable, remain connected to the engagement record.',
    link: 'View Payment Record',
    href: '#records',
    src: '/images/payments-payouts/payment-record-laptop.webp',
    alt: 'A payment record open on a laptop',
  },
];

const rules = [
  { tag: 'Wording', body: '“Payment state” and “payout state” — never “safe” or “guaranteed” without an established mechanism.' },
  { tag: 'Timing', body: '“Estimated” only with a real estimate source; otherwise “timing shown when available.”' },
  { tag: 'Released ≠ received', body: 'A release is never presented as the professional having been paid.' },
  { tag: 'Initiated ≠ available', body: 'Funding initiated never means funds are available.' },
];

export const PaymentsConfidence: React.FC = () => {
  return (
    <section id="confidence" className="bg-[#F6F5F2] py-16 sm:py-24">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Payment confidence" title="Clear payment state," accent="on both sides." />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
          {cards.map((c, idx) => (
            <div key={c.title} className="bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] overflow-hidden flex flex-col">
              <div className="relative h-48 bg-stone-300">
                <Image src={c.src} alt={c.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <div className="text-[#0B6E69] text-xs font-mono tracking-wide">{String(idx + 1).padStart(2, '0')}</div>
                <h3 className="mt-2 text-[#0F151B] text-xl font-medium">{c.title}</h3>
                <p className="mt-2 text-[#5A6169] text-base leading-6 flex-1">{c.body}</p>
                <a href={c.href} className="mt-4 inline-flex items-center gap-1.5 text-[#0B6E69] text-sm font-medium hover:underline">
                  {c.link}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-5">
          {rules.map((r) => (
            <div key={r.tag} className="pt-3 border-t border-[#D9D2C5]">
              <div className="text-[#0B6E69] text-xs font-mono font-medium uppercase tracking-wide mb-1">{r.tag}</div>
              <p className="text-[#2B333B] text-sm leading-5">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PaymentsConfidence;
