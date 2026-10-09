import React from 'react';
import { ImageStrip } from '@/components/shared/ImageStrip';

const tiles = [
  {
    label: 'Clear before you commit',
    src: '/images/refund-cancellation/open-office-engagements.webp',
    alt: 'An open office where teams manage engagements',
  },
  {
    label: 'Visible to both sides',
    src: '/images/refund-cancellation/professional-notice-desk.webp',
    alt: 'A professional reviewing a notice at a desk',
  },
  {
    label: 'Recorded outcomes',
    src: '/images/refund-cancellation/workspace-ready.webp',
    alt: 'A workspace ready for review',
  },
];

export const RefundImageStrip: React.FC = () => <ImageStrip tiles={tiles} />;

export default RefundImageStrip;
