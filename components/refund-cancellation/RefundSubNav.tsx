import React from 'react';
import { PageSubNav } from '@/components/shared/PageSubNav';

const navItems = [
  { label: 'Inputs', id: 'inputs' },
  { label: 'What changes', id: 'what-changes' },
  { label: 'How it works', id: 'how-it-works' },
  { label: 'Impact preview', id: 'impact-preview' },
  { label: 'Request', id: 'request' },
  { label: 'Refund', id: 'refund' },
  { label: 'Both sides', id: 'both-sides' },
  { label: 'Enterprise', id: 'enterprise' },
  { label: 'Boundaries', id: 'boundaries' },
  { label: 'Records', id: 'records' },
  { label: 'FAQ', id: 'faq' },
];

export const RefundSubNav: React.FC = () => <PageSubNav items={navItems} />;

export default RefundSubNav;
