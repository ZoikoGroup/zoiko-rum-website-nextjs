import React from 'react';
import { ImageStrip } from '@/components/shared/ImageStrip';

const tiles = [
  {
    label: 'Agreed milestones',
    src: '/images/escrow-protection/open-plan-office.webp',
    alt: 'An open-plan office where buyers and professionals collaborate',
  },
  {
    label: 'Clear review',
    src: '/images/escrow-protection/tidy-workspace-laptop.webp',
    alt: 'A tidy workspace with a laptop ready for review',
  },
  {
    label: 'Visible outcomes',
    src: '/images/escrow-protection/colleagues-reviewing-deliverables.webp',
    alt: 'Two colleagues reviewing deliverables at their laptops',
  },
];

export const EscrowImageStrip: React.FC = () => <ImageStrip tiles={tiles} />;

export default EscrowImageStrip;
