import React from 'react';
import { FaqSection, type FaqItem } from '@/components/shared/FaqSection';

const faqs: FaqItem[] = [
  {
    question: 'What is Browse Services on ZoikoRum?',
    answer:
      'A directory of the professional-service areas published on ZoikoRum. It helps you understand where a service fits and move to relevant professionals, firms or a structured requirement.',
  },
  {
    question: 'What types of professional services can I browse?',
    answer:
      'Strategy & Consulting, Technology & AI, Finance & Accounting, Legal & Compliance, Marketing & Growth, Design & Creative, People & HR, and Engineering & Architecture — each with its own specialist services.',
  },
  {
    question: 'What is the difference between Browse Services and Find Professionals?',
    answer:
      'Browse Services starts from the service you need. Find Professionals starts from the people and firms, with their profile-specific verification, experience and availability.',
  },
  {
    question: 'What is the difference between Browse Services and Browse Categories?',
    answer:
      'Categories group services into broad families. Browse Services lets you search, filter and preview individual services within those families.',
  },
  {
    question: 'Can I search in plain language?',
    answer:
      'Yes. Describe what you need help with and the search matches relevant services. If nothing fits, you can post a requirement instead.',
  },
  {
    question: 'Does ZoikoRum guarantee that a listed service is available everywhere?',
    answer:
      'No. Availability and professional eligibility can vary by service and market, and regulated services carry an eligibility note.',
  },
  {
    question: 'Can I see professionals for a specific service?',
    answer:
      'Yes. Preview a service to see example professionals and firms, then view all professionals for that service.',
  },
  {
    question: 'What if I cannot find the service I need?',
    answer:
      'Post a requirement. ZoikoRum can route it to relevant marketplace paths rather than forcing a weak category match.',
  },
];

export const BrowseFaq: React.FC = () => (
  <FaqSection
    titleLines={['Browse', 'Services,']}
    accent="answered."
    link={{ label: 'Browse Categories', href: '#families' }}
    faqs={faqs}
  />
);

export default BrowseFaq;
