import React from 'react';
import { CtaBanner } from '@/components/shared/CtaBanner';

export const PaymentsCtaBanner: React.FC = () => (
  <CtaBanner
    eyebrow="Get started"
    title="Every step,"
    accentLines={['accounted for.']}
    body="Fund engagements, track payouts, or govern payments across your organization."
    links={[
      { tag: 'Buyers', label: 'Find Professionals', href: '/find-professionals' },
      { tag: 'Professionals', label: 'Join as a Professional', href: '/become-a-professional' },
      { tag: 'Enterprise', label: 'Enterprise Access', href: '/enterprises' },
    ]}
    image={{
      src: '/images/payments-payouts/team-planning-engagement.webp',
      alt: 'A team planning an engagement around a table',
    }}
    disclaimer="Payment methods, provider roles, fees, currencies, settlement/payout timing, protections and availability vary by supported market, engagement and program terms. ZoikoRum does not provide tax advice."
  />
);

export default PaymentsCtaBanner;
