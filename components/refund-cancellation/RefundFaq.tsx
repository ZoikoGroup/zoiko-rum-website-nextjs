import React from 'react';
import { FaqSection, type FaqItem } from '@/components/shared/FaqSection';

const faqs: FaqItem[] = [
  {
    question: 'Can I cancel a ZoikoRum engagement?',
    answer:
      'You can request a cancellation where the governing terms support it. The request is evaluated against the contract, work, payment, approval and dispute state before anything changes.',
  },
  {
    question: 'Does cancellation automatically mean I get a refund?',
    answer:
      'No. Cancellation and refund are separate. A refund review applies only where the governing terms and current payment state make it relevant.',
  },
  {
    question: 'What happens if work has already been delivered or accepted?',
    answer:
      'Accepted work is not automatically reversed. The impact preview shows which milestones are affected and which stay unchanged, including payouts for accepted work.',
  },
  {
    question: 'What if the buyer and professional disagree?',
    answer:
      'The request is preserved and routed to Dispute Resolution, which owns the decision. Any resulting hold or resolution is shown here once recorded.',
  },
  {
    question: 'How long will a refund take?',
    answer:
      'Timing depends on the provider, payment method and governing terms. ZoikoRum shows the current status and provider reference where permitted — without inventing timelines.',
  },
  {
    question: 'Who approves a cancellation or refund?',
    answer:
      'The actor with the required authority under your organization’s policy, such as a budget owner. The requester is not automatically the authorizer.',
  },
  {
    question: 'Can ZoikoRum AI decide whether I get a refund?',
    answer:
      'No. AI may help organize information, but refund and cancellation outcomes remain subject to defined human or policy authority.',
  },
  {
    question: 'Are cancellation and refund rules the same everywhere?',
    answer:
      'No. Rights, amounts, timing, provider roles, fees and availability vary by engagement, program and jurisdiction, and are shown before you commit.',
  },
];

export const RefundFaq: React.FC = () => (
  <FaqSection
    titleLines={['Refund &', 'Cancellation,']}
    accent="answered."
    image={{
      src: '/images/refund-cancellation/professional-reading-terms.webp',
      alt: 'A professional reading terms',
    }}
    link={{ label: 'Payment Support', href: '/payment-support' }}
    faqs={faqs}
  />
);

export default RefundFaq;
