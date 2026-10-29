import React from 'react';
import { CtaBanner } from '@/components/shared/CtaBanner';

export const EscrowCtaBanner: React.FC = () => (
  <CtaBanner
    eyebrow="Get started"
    title="Engage with"
    accentLines={['clearer', 'payment conditions.']}
    body="Find the right professional, agree milestones, and see what must happen before funds move."
    links={[
      { tag: 'Buyers', label: 'Find Professionals', href: '/find-professionals' },
      { tag: 'Buyers', label: 'Post a Requirement', href: '/post-a-requirement' },
      { tag: 'Enterprise', label: 'Enterprise Access', href: '/enterprises' },
    ]}
    image={{
      src: '/images/escrow-protection/team-reviewing-deliverables.webp',
      alt: 'A team reviewing milestone deliverables together',
    }}
    promises={[
      'No countdown pressure',
      'No hidden fees at the last click',
      'No preselected waiver of dispute or refund rights',
      'No “released” before provider confirmation',
    ]}
    disclaimer="ZoikoRum provides marketplace, governance, payment and evidence infrastructure and does not guarantee a professional’s work. Payment-protection mechanisms, provider roles, fees and availability vary by market and engagement."
  />
);

export default EscrowCtaBanner;
