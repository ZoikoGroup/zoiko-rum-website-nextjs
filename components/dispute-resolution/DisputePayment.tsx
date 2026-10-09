import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const diagnostic = [
  ['Current state', 'The exact source-domain state — no derived “safe / unsafe” score.'],
  ['What this means', 'A plain-language explanation of the current restriction or availability.'],
  ['Why it applies', 'The linked rule, approval, dispute state, milestone state, provider status or configuration.'],
  ['Effective time', 'Timestamp and last source refresh.'],
  ['What must happen next', 'Only deterministic configured conditions — otherwise “next action pending review.”'],
  ['Owner', 'Payment Protection, Payments & Payouts, Refund & Cancellation or an external provider.'],
];

export const DisputePayment: React.FC = () => {
  return (
    <section id="payment" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Payment holds & protection"
          title="The effect on money —"
          accent="shown, not executed here."
          aside={
            <Link href="/escrow-protection" className="inline-flex items-center gap-2 text-[#0F151B] font-medium hover:text-[#0B6E69] transition-colors">
              Escrow Protection <ArrowRight className="w-4 h-4 text-[#0B6E69]" />
            </Link>
          }
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Photo + diagnostic overlay */}
          <div className="lg:col-span-5 relative min-h-[460px] sm:min-h-[560px] rounded-3xl sm:rounded-[32px] overflow-hidden bg-stone-300">
            <Image
              src="/images/dispute-resolution/milestone-review-laptop.webp"
              alt="A milestone review open on a laptop beside a cup of tea"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <div className="absolute left-3 right-3 bottom-3 sm:left-5 sm:right-5 sm:bottom-5 p-5 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg">
              <div className="text-[#6B7280] text-[11px] font-mono uppercase tracking-wider mb-2">
                Payment-state diagnostic · Example
              </div>
              <div className="text-[#0F151B] text-lg font-semibold mb-1">Release restricted · dispute hold</div>
              <div className="text-[#5A6169] text-sm mb-3">Owner: Payment Protection · effective [timestamp]</div>
              <button type="button" className="min-h-9 px-3 bg-[#0F151B] hover:bg-[#1E2730] rounded-lg text-white text-sm transition-colors">
                Open diagnostic
              </button>
            </div>
          </div>

          {/* Diagnostic rows + boundary */}
          <div className="lg:col-span-7 flex flex-col gap-2">
            {diagnostic.map(([label, body]) => (
              <div
                key={label}
                className="px-5 py-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1 sm:gap-5"
              >
                <span className="text-[#0F151B] text-sm font-medium">{label}</span>
                <span className="text-[#5A6169] text-sm leading-6">{body}</span>
              </div>
            ))}
            <div className="mt-2 p-5 sm:p-6 bg-[#10161C] rounded-2xl">
              <div className="text-[#E2B26B] text-[11px] font-mono uppercase tracking-wider mb-2">Boundary</div>
              <p className="text-white text-sm sm:text-base leading-7">
                Filing a dispute does not automatically stop or refund payment. Treatment depends on the
                supported mechanism, governing terms, program and case state — shown before or
                immediately after filing where known.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DisputePayment;
