import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

const routes = [
  { state: 'Manual / compliance / payment hold', body: 'Shows that release is blocked with an approved reason category, source and next route.', owner: 'Payment Security / provider' },
  { state: 'Open dispute', body: 'Reflects the dispute-linked hold or state and preserves payment context.', owner: 'Dispute Resolution' },
  { state: 'Cancellation', body: 'Reflects that the milestone no longer follows the normal release path.', owner: 'Refund & Cancellation' },
  { state: 'Refund requested', body: 'Shows that a refund process exists and its status.', owner: 'Refund & Cancellation' },
  { state: 'Refund completed', body: 'Reflects the provider-confirmed outcome and record reference where permitted.', owner: 'Refund & Cancellation + Payments' },
  { state: 'Payment method failure', body: 'Explains that funding is not confirmed — no protected or funded claim.', owner: 'Payments & Payouts' },
  { state: 'Provider restriction', body: 'Explains a market or provider limitation without blaming the user.', owner: 'Payment Support / market terms' },
  { state: 'Changed milestone', body: 'Marks prior release conditions as stale or superseded.', owner: 'Contracts / Change Control' },
];

const holdReasons = [
  'DISPUTE_HOLD',
  'POLICY_OR_APPROVAL_HOLD',
  'PROVIDER_REVIEW',
  'PAYMENT_FAILURE',
  'VERSION_CHANGED',
  'CANCELLATION_PENDING',
  'REFUND_PENDING',
  'COMPLIANCE_OR_LEGAL_RESTRICTION',
  'OTHER_APPROVED_REASON',
];

export const EscrowHolds: React.FC = () => {
  return (
    <section id="holds" className="bg-white border-y border-[#E6E1D8] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Holds, changes & disputes"
          title="When something changes,"
          accent="the right workflow takes over."
          aside="Escrow Protection shows the state and the route. Specialist workflows own the decision."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: photo + stale-state warning */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative h-72 rounded-3xl overflow-hidden bg-stone-300">
              <Image
                src="/images/escrow-protection/reviewer-contract-versions.webp"
                alt="A reviewer comparing contract versions at a desk"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
            <div className="p-5 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#F0D2A6]">
              <span className="px-1.5 py-0.5 bg-[#FBEFDC] rounded-[5px] outline outline-1 outline-offset-[-1px] outline-[#F0D2A6] text-[#7A4A12] text-[10px] font-mono uppercase tracking-wide">
                Stale-state warning
              </span>
              <p className="mt-3 text-[#4A3208] text-base sm:text-lg font-medium leading-7">
                &ldquo;This milestone changed after funding. Release conditions must be revalidated
                before funds can move.&rdquo;
              </p>
              <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
                <div className="flex-1 px-3 py-2.5 bg-[#F6F5F2] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
                  <div className="text-[#6B7280] text-[10px] font-mono uppercase tracking-wide">Funded against</div>
                  <div className="text-[#0F151B] text-sm">Milestone v2 · Contract v4</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#7A4A12] shrink-0 self-center rotate-90 sm:rotate-0" />
                <div className="flex-1 px-3 py-2.5 bg-[#F6F5F2] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8]">
                  <div className="text-[#6B7280] text-[10px] font-mono uppercase tracking-wide">Current</div>
                  <div className="text-[#0F151B] text-sm">Milestone v3 · Contract v4</div>
                </div>
              </div>
              <p className="mt-3 text-[#5A6169] text-sm leading-6">
                Shows who changed it and the owning route. No silent transfer of release authority to
                the new version.
              </p>
            </div>
          </div>

          {/* Right: route table + reason codes */}
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-2">
              {routes.map((r) => (
                <div
                  key={r.state}
                  className="px-4 sm:px-5 py-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] grid grid-cols-1 sm:grid-cols-[150px_1fr] xl:grid-cols-[170px_1fr_170px] gap-x-5 gap-y-1.5 items-center"
                >
                  <span className="text-[#0F151B] text-sm sm:text-base font-medium">{r.state}</span>
                  <span className="text-[#5A6169] text-sm leading-5">{r.body}</span>
                  <span className="sm:col-start-2 xl:col-start-auto text-[#0B6E69] xl:text-[#0F151B] text-sm xl:text-right inline-flex xl:justify-end items-center gap-1.5">
                    {r.owner}
                    <ArrowRight className="w-4 h-4 text-[#0B6E69] shrink-0" />
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="pr-1 text-[#6B7280] text-[11px] font-mono uppercase tracking-wide">
                Hold reasons · Recommended
              </span>
              {holdReasons.map((code) => (
                <span
                  key={code}
                  className="px-2 py-1 bg-white rounded-md outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] text-[#2B333B] text-[11px] font-mono"
                >
                  {code}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[#5A6169] text-sm leading-6">
              Reason labels are audience-safe. Sensitive compliance or legal detail may reduce to a
              general explanation plus a support route.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EscrowHolds;
