import React from 'react';
import { FaqSection, type FaqItem } from '@/components/shared/FaqSection';

const faqs: FaqItem[] = [
  {
    question: 'What are Payments & Payouts on ZoikoRum?',
    answer:
      'The funding, release, settlement and payout steps of an engagement, connected to the engagement state that authorizes them, with a clear record on both sides.',
  },
  {
    question: 'Does a released payment mean the professional has already been paid?',
    answer:
      'No. A release is not a completed payout. The professional sees payout state separately, and a payout is shown as completed only with authoritative completion evidence.',
  },
  {
    question: 'What can affect payment or payout progress?',
    answer:
      'Holds, disputes, refund or cancellation requests, change orders, pending approvals and policy decisions. Each dependency is shown with its owner and next action.',
  },
  {
    question: 'How quickly are professionals paid?',
    answer:
      'Timing depends on the provider, payout method, market and program terms. ZoikoRum shows an estimate only when a real estimate source exists; otherwise timing is shown when available.',
  },
  {
    question: 'Are fees shown before payment?',
    answer:
      'Yes. The applicable amount, known fees, currency and relevant terms are disclosed before any paid action. Unknown fees or taxes are never treated as zero.',
  },
  {
    question: 'Does ZoikoRum support every currency and country?',
    answer:
      'No. Availability is shown for your market and program as supported, limited or unavailable before you rely on it.',
  },
  {
    question: 'What happens if a payment is disputed?',
    answer:
      'A dispute-linked restriction is shown on the payment and routed to Dispute Resolution, which owns the decision. Contradictory payout actions are disabled while it is active.',
  },
  {
    question: 'Can AI release or reroute a payment?',
    answer:
      'No. AI may help organize information, but release, payout and routing decisions remain with defined human or policy authority.',
  },
];

export const PaymentsFaq: React.FC = () => (
  <FaqSection
    titleLines={['Payments', '& Payouts,']}
    accent="answered."
    image={{
      src: '/images/payments-payouts/phone-payment-wallet.webp',
      alt: 'A phone payment confirmation beside a wallet',
    }}
    link={{ label: 'Payment Support', href: '/payment-support' }}
    faqs={faqs}
  />
);

export default PaymentsFaq;
