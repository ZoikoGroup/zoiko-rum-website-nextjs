import React from 'react';
import { FaqSection, type FaqItem } from '@/components/shared/FaqSection';

const faqs: FaqItem[] = [
  {
    question: 'How does ZoikoRum support legal and compliance teams?',
    answer:
      'It helps teams source external legal, compliance, privacy and regulatory expertise, then connects each engagement to approved requirements, verification, authority, contracts, change control and source-linked records.',
  },
  {
    question: 'Does ZoikoRum provide legal or compliance advice?',
    answer:
      'No. ZoikoRum provides marketplace and engagement infrastructure. Advice comes from the professionals you engage, under the terms you agree with them.',
  },
  {
    question: 'Can ZoikoRum verify that a professional is allowed to work on a matter?',
    answer:
      'ZoikoRum shows what was checked — such as identity, credentials and jurisdiction context — with source and currentness. It does not determine legal authorization for every jurisdiction or matter.',
  },
  {
    question: 'Can legal teams require approvals before an engagement proceeds?',
    answer:
      'Yes, where configured. Required reviews, approvals and signatures route through Approval Workflows, and each decision records the actor, authority and version it applies to.',
  },
  {
    question: 'What happens if scope or terms change?',
    answer:
      'A material change creates a new agreement version. Prior approvals stay bound to the earlier version, and re-evaluation or reapproval is triggered before the change takes effect.',
  },
  {
    question: 'Is this a legal matter management or GRC system?',
    answer:
      'No. ZoikoRum does not replace matter management, GRC, eDiscovery, CLM, e-billing or ERP systems. It governs the external engagement and keeps its records source-linked.',
  },
  {
    question: 'How does ZoikoRum handle confidential information?',
    answer:
      'Intake asks only for the business context needed to evaluate fit. Matter titles can be restricted, access is permissioned server-side, and analytics exclude free text and sensitive matter data.',
  },
  {
    question: 'Can ZoikoRum support cross-border legal or compliance engagements?',
    answer:
      'Yes, where supported. Jurisdiction, service geography and availability are shown for each context, and global availability never implies legal equivalence across markets.',
  },
  {
    question: 'What can legal and compliance teams retain as evidence?',
    answer:
      'Authorized requirement, trust, authority, contract, delivery and audit evidence, each owned by its source domain and subject to access and retention rules.',
  },
  {
    question: 'How is AI used on this page?',
    answer:
      'AI may summarize permitted records. It cannot approve, decide exceptions or recommend bypassing a required review.',
  },
];

export const LegalFaq: React.FC = () => (
  <FaqSection
    titleLines={['Legal &', 'compliance,']}
    accent="answered."
    link={{ label: 'Request a Demo', href: '/request-demo' }}
    faqs={faqs}
  />
);

export default LegalFaq;
