import React from 'react';
import type { Metadata } from 'next';
import { BrowseExperience, BrowseRoutes, BrowseFaq, BrowseCtaBanner } from '@/components/browse-services';

export const metadata: Metadata = {
  title: 'Browse Services — Professional Services by Outcome or Discipline | Zoikorum',
  description:
    'Browse professional services by outcome or discipline, understand where each service fits, and move directly to relevant professionals, firms or a structured requirement.',
};

export default function BrowseServicesPage() {
  return (
    <div className="w-full bg-[#F6F5F2] text-gray-900 overflow-hidden">
      {/* 1–9. Hero, sticky nav, families, outcomes, directory, professionals, trust, related and
          post-a-requirement — these share filter and selected-service state */}
      <BrowseExperience />

      {/* 10. Routes for Teams & Enterprise */}
      <BrowseRoutes />

      {/* 11. Frequently Asked Questions */}
      <BrowseFaq />

      {/* 12. Get Started CTA Banner */}
      <BrowseCtaBanner />
    </div>
  );
}
