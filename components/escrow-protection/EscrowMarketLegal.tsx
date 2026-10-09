import React from 'react';
import Image from 'next/image';
import { SectionHeader } from '@/components/shared/SectionHeader';

const items = [
  { title: 'Availability', body: 'Whether this mechanism is available for your market and engagement.', rule: 'No universal availability claim' },
  { title: 'Mechanism name', body: 'Approved market-specific term: escrow, safeguarded funding, payment protection or other approved wording.', rule: '“Escrow” only where supported' },
  { title: 'Provider role', body: 'Which approved provider performs the payment function, if disclosure is permitted.', rule: 'Provider names never invented' },
  { title: 'ZoikoRum role', body: 'The platform and orchestration role, stated accurately.', rule: 'No implication ZoikoRum holds funds unless true' },
  { title: 'Funding timing', body: 'A plain-language timing model without unsupported SLAs.', rule: 'Approved wording only' },
  { title: 'Release conditions', body: 'Which engagement states are relevant.', rule: 'Matches actual implementation and terms' },
  { title: 'Fees route', body: 'Link to current Pricing / Fees & Billing.', rule: 'No hidden or stale percentages' },
  { title: 'Dispute / refund effect', body: 'High-level effect plus the specialist route.', rule: 'Never adjudicated on this page' },
  { title: 'Governing terms', body: 'Relevant payment terms, engagement terms and privacy notices.', rule: 'Versioned and current' },
  { title: 'Jurisdiction note', body: 'Features may differ by jurisdiction.', rule: 'Always visible before funding commitment' },
];

export const EscrowMarketLegal: React.FC = () => {
  return (
    <section id="market" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Market, provider & legal mechanism"
          title="Who handles funds — and"
          accent="what applies in your market."
          aside="Rendered from market configuration governed by Legal and Payments — never hard-coded marketing copy."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Photo with context card */}
          <div className="lg:col-span-5 relative min-h-[440px] sm:min-h-[520px] rounded-3xl sm:rounded-[32px] overflow-hidden bg-stone-300">
            <Image
              src="/images/escrow-protection/payment-terms-lounge.webp"
              alt="A professional reviewing payment terms in a lounge area"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <div className="absolute left-4 right-4 bottom-4 p-5 bg-white rounded-2xl shadow-lg">
              <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
                Your context
              </span>
              <div className="mt-3 text-[#0F151B] text-base font-medium">
                Market: [Detected market] · Engagement: [Type]
              </div>
              <p className="mt-2 text-[#5A6169] text-sm leading-6">
                Mechanism, provider role, fees and terms appear here before any funding commitment.
              </p>
            </div>
          </div>

          {/* Disclosure grid + legal pattern */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {items.map((item) => (
                <div
                  key={item.title}
                  className="p-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] flex flex-col"
                >
                  <h3 className="text-[#0F151B] text-sm font-semibold mb-1.5">{item.title}</h3>
                  <p className="text-[#5A6169] text-sm leading-5 flex-1">{item.body}</p>
                  <p className="mt-3 text-[#2B333B] text-xs font-mono leading-5">{item.rule}</p>
                </div>
              ))}
            </div>
            <div className="p-6 bg-[#10161C] rounded-2xl">
              <div className="text-[#E2B26B] text-[11px] font-mono uppercase tracking-wider mb-2">
                Legal copy pattern
              </div>
              <p className="text-white text-base leading-7">
                &ldquo;Payment-protection features vary by market and engagement. Where available,
                funding and release can be linked to milestone, acceptance, approval, hold and dispute
                state. The applicable provider role, protections, fees and terms are shown before you
                use the payment feature.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EscrowMarketLegal;
