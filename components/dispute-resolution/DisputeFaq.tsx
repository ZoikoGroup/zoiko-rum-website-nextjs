import React from 'react';
import { FaqSection, type FaqItem } from '@/components/shared/FaqSection';

const faqs: FaqItem[] = [
  {
    question: 'What is ZoikoRum Dispute Resolution?',
    answer:
      'It is the governed process for raising and working through an engagement issue. It connects the case to the scope, versions, messages, deliverables, acceptance decisions and payment state behind the engagement, and keeps a traceable record.',
  },
  {
    question: 'What evidence can be used in a dispute?',
    answer:
      'Source-linked records such as contracts, milestones, deliverables, acceptance decisions, messages and payment state, plus permitted party submissions. Every item shows where it came from and who can see it.',
  },
  {
    question: 'Does filing a dispute automatically stop or refund payment?',
    answer:
      'No. Payment treatment depends on the supported mechanism, governing terms, program and case state. The known payment effect is shown before or immediately after filing.',
  },
  {
    question: 'Does ZoikoRum offer mediation?',
    answer:
      'Only where approved terms and configuration provide it. When mediation applies, the provider or process, cost responsibility and consequences are shown from those terms.',
  },
  {
    question: 'Who decides a dispute?',
    answer:
      'The authority defined by the applicable process and governing terms. The deciding role and its authority are stated for each route — never assumed.',
  },
  {
    question: 'Can AI decide a dispute?',
    answer:
      'No. AI may help summarize or organize permitted information. Consequential outcomes remain subject to defined human or policy authority and appropriate oversight.',
  },
  {
    question: 'Can I see the other party’s evidence?',
    answer:
      'You can see evidence that the process permits for your role. Visibility is set per item, and some items may be restricted to one organization.',
  },
  {
    question: 'What happens after a dispute is resolved?',
    answer:
      'The authorized outcome is recorded with its reason, and any downstream actions are sent to the payment, refund or contract domains that own them. The case record stays connected to the engagement.',
  },
  {
    question: 'Is dispute resolution available everywhere?',
    answer:
      'Not universally. Process, mediation, payment treatment and timing vary by jurisdiction, market and program terms, and are stated before use.',
  },
  {
    question: 'Does ZoikoRum guarantee the result of a dispute?',
    answer:
      'No. ZoikoRum provides process, evidence and payment-workflow infrastructure. It does not promise a particular outcome, refund, payment or professional result.',
  },
];

export const DisputeFaq: React.FC = () => (
  <FaqSection
    titleLines={['Dispute', 'Resolution,']}
    accent="answered."
    image={{
      src: '/images/dispute-resolution/hands-typing-response.webp',
      alt: 'Hands typing a case response on a laptop',
    }}
    link={{ label: 'Get dispute support', href: '/contact' }}
    faqs={faqs}
  />
);

export default DisputeFaq;
