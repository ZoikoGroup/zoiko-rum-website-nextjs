import React from 'react';
import { ImageStrip } from '@/components/shared/ImageStrip';

const tiles = [
  {
    label: 'Respond with evidence',
    src: '/images/dispute-resolution/professional-bright-desk.webp',
    alt: 'A professional reviewing a case at a bright desk',
  },
  {
    label: 'Review with context',
    src: '/images/dispute-resolution/tidy-review-workspace.webp',
    alt: 'A tidy workspace prepared for a review session',
  },
  {
    label: 'Resolve with a record',
    src: '/images/dispute-resolution/colleagues-lounge-resolution.webp',
    alt: 'Colleagues talking through a resolution in a lounge',
  },
];

export const DisputeImageStrip: React.FC = () => <ImageStrip tiles={tiles} />;

export default DisputeImageStrip;
