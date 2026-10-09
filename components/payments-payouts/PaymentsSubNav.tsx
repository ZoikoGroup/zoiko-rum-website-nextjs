import React from 'react';
import { PageSubNav } from '@/components/shared/PageSubNav';

const navItems = [
  { label: 'Confidence', id: 'confidence' },
  { label: 'How it works', id: 'how-it-works' },
  { label: 'Buyer funding', id: 'buyer-funding' },
  { label: 'Professional payout', id: 'professional-payout' },
  { label: 'Dependencies', id: 'dependencies' },
  { label: 'Fees & disclosure', id: 'fees' },
  { label: 'Records', id: 'records' },
  { label: 'Availability', id: 'availability' },
  { label: 'FAQ', id: 'faq' },
];

export const PaymentsSubNav: React.FC = () => <PageSubNav items={navItems} />;

export default PaymentsSubNav;
