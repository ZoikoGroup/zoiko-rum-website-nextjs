import React from 'react';
import { CtaBanner } from '@/components/shared/CtaBanner';

export const RefundCtaBanner: React.FC = () => (
  <CtaBanner
    eyebrow="Next steps"
    title="Engage with"
    accentLines={['clarity —', 'even when plans change.']}
    body="Find the right professional, join as one, or govern engagements across your organization."
    links={[
      { tag: 'Buyers', label: 'Find Professionals', href: '/find-professionals' },
      { tag: 'Professionals', label: 'Join ZoikoRum', href: '/become-a-professional' },
      { tag: 'Enterprise', label: 'Enterprise Access', href: '/enterprises' },
    ]}
    image={{
      src: '/images/refund-cancellation/team-planning-engagement.webp',
      alt: 'A team planning their next engagement',
    }}
    disclaimer="Cancellation/refund rights, amounts, timing, provider roles, fees and availability vary by engagement, program and jurisdiction. ZoikoRum does not provide legal advice or promise a refund."
  />
);

export default RefundCtaBanner;
