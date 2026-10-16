import React from 'react';
import { CtaBanner } from '@/components/shared/CtaBanner';

export const BrowseCtaBanner: React.FC = () => (
  <CtaBanner
    eyebrow="Get started"
    title="Find the service."
    accentLines={['Find the right professional.']}
    body="Browse services, describe a need, or set up governed access for your organization."
    links={[
      { tag: 'Discover', label: 'Find Professionals', href: '/find-professionals' },
      { tag: 'Describe', label: 'Post a Requirement', href: '#post-requirement' },
      { tag: 'Govern', label: 'Enterprise Access', href: '/enterprises' },
    ]}
    image={{
      src: '/images/browse-services/cta-team-planning.webp',
      alt: 'A team planning their next engagement',
    }}
    disclaimer="Availability and professional eligibility may vary by service and market. ZoikoRum does not guarantee a professional’s suitability or availability."
  />
);

export default BrowseCtaBanner;
