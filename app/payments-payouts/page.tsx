import React from 'react';
import type { Metadata } from 'next';
import {
  PaymentsHero,
  PaymentsSubNav,
  PaymentsConfidence,
  PaymentsHowItWorks,
  PaymentsBuyerFunding,
  PaymentsPayoutWorkspace,
  PaymentsDependencies,
  PaymentsFees,
  PaymentsRecords,
  PaymentsAvailability,
  PaymentsImageStrip,
  PaymentsFaq,
  PaymentsCtaBanner,
} from '@/components/payments-payouts';

export const metadata: Metadata = {
  title: 'Payments & Payouts — Funding to Payout, Accounted For | Zoikorum',
  description:
    'Move from funding to professional payout with every step accounted for. ZoikoRum connects payment actions to the engagement state that authorizes them.',
};

export default function PaymentsPayoutsPage() {
  return (
    <div className="w-full bg-[#F6F5F2] text-gray-900 overflow-hidden">
      {/* 1. Hero with Scenario Switcher (Buyer · Shared · Professional) */}
      <PaymentsHero />

      {/* 2. Sticky On-Page Sub Navigation */}
      <PaymentsSubNav />

      {/* 3. Payment Confidence */}
      <PaymentsConfidence />

      {/* 4. Six Stages, Two Perspectives */}
      <PaymentsHowItWorks />

      {/* 5. Buyer Funding Workspace */}
      <PaymentsBuyerFunding />

      {/* 6. Professional Payout Workspace */}
      <PaymentsPayoutWorkspace />

      {/* 7. What Can Affect Progress */}
      <PaymentsDependencies />

      {/* 8. Fees, Currency, Tax & Provider */}
      <PaymentsFees />

      {/* 9. Payment Records & Reconciliation */}
      <PaymentsRecords />

      {/* 10. Availability by Market & Program */}
      <PaymentsAvailability />

      {/* 11. Image Strip */}
      <PaymentsImageStrip />

      {/* 12. Frequently Asked Questions */}
      <PaymentsFaq />

      {/* 13. Get Started CTA Banner */}
      <PaymentsCtaBanner />
    </div>
  );
}
