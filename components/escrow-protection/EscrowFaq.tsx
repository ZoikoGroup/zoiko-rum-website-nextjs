import React from 'react';
import { FaqSection, type FaqItem } from '@/components/shared/FaqSection';

const faqs: FaqItem[] = [
  {
    question: 'How does payment protection work?',
    answer:
      'Where supported, funding is linked to an agreed milestone. Release depends on the conditions that apply to that engagement — such as acceptance, required approvals and the absence of an active hold or dispute — and each step is recorded in the engagement record.',
  },
  {
    question: 'Is this always regulated escrow?',
    answer:
      'No. The mechanism depends on your market and engagement. It may be escrow, safeguarded funding or another approved payment-protection mechanism. The applicable name, provider role and terms are shown before you fund.',
  },
  {
    question: 'When can funds be released?',
    answer:
      'Only when the release conditions for the current milestone version are satisfied and the approved provider confirms the outcome. Funds are not shown as “released” before provider confirmation.',
  },
  {
    question: 'What if I request changes?',
    answer:
      'The milestone moves to a changes-requested state against the acceptance criteria. Funding stays in place while the professional responds, and release conditions are re-evaluated after resubmission.',
  },
  {
    question: 'What if there is a dispute?',
    answer:
      'An open dispute can place a hold on release under the governing terms. The page shows the hold and routes you to Dispute Resolution, which owns the decision.',
  },
  {
    question: 'Can a professional see whether a milestone is funded?',
    answer:
      'Yes. Professionals can see whether funding is required before work, whether it is confirmed, and the release and hold status for their engagement.',
  },
  {
    question: 'Does ZoikoRum guarantee the professional’s work?',
    answer:
      'No. ZoikoRum provides marketplace, governance, payment and evidence infrastructure. Payment protection links funding to agreed conditions; it is not a guarantee of a professional’s work.',
  },
  {
    question: 'Who processes or holds the money?',
    answer:
      'An approved payment provider performs the payment function. Where disclosure is permitted, the provider and its role are shown before funding. ZoikoRum does not imply that it holds funds unless that is the case.',
  },
  {
    question: 'Are fees shown before I fund?',
    answer:
      'Yes. Applicable fees are disclosed before any funding commitment and link to current Pricing / Fees & Billing — no hidden or last-click fees.',
  },
  {
    question: 'Is this available globally?',
    answer:
      'Not universally. Availability, mechanism, provider roles and fees vary by market and engagement. A jurisdiction note is always visible before you commit to funding.',
  },
];

export const EscrowFaq: React.FC = () => (
  <FaqSection
    titleLines={['Escrow', 'Protection,']}
    accent="answered."
    image={{
      src: '/images/escrow-protection/colleagues-discussing-milestone.webp',
      alt: 'Two colleagues discussing a milestone at their laptops',
    }}
    link={{ label: 'Payment Support', href: '/payment-support' }}
    faqs={faqs}
  />
);

export default EscrowFaq;