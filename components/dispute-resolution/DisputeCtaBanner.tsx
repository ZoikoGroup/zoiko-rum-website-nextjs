import React from 'react';
import { CtaBanner } from '@/components/shared/CtaBanner';

export const DisputeCtaBanner: React.FC = () => (
  <CtaBanner
    eyebrow="Next steps"
    title="Resolve with"
    accentLines={['clearer evidence.']}
    body="Get help with a case, understand a payment state, or set up governance for your organization."
    links={[
      { tag: 'Case', label: 'Get dispute support', href: '/contact' },
      { tag: 'Payments', label: 'Payment help', href: '/escrow-protection' },
      { tag: 'Enterprise', label: 'Enterprise Access', href: '/enterprises' },
    ]}
    image={{
      src: '/images/dispute-resolution/team-next-steps.webp',
      alt: 'A team aligned around a laptop, reviewing next steps',
    }}
    disclaimer="ZoikoRum provides process, evidence and payment-workflow infrastructure and does not promise a particular outcome, refund, payment or professional result. Availability varies by jurisdiction, market and program terms."
  />
);

export default DisputeCtaBanner;
