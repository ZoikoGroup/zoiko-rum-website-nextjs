import React from 'react';
import { ImageStrip } from '@/components/shared/ImageStrip';

const tiles = [
  {
    label: 'Fund with clarity',
    src: '/images/payments-payouts/buyer-funding-tablet.webp',
    alt: 'A buyer funding an engagement on a tablet',
  },
  {
    label: 'Release with conditions',
    src: '/images/payments-payouts/workspace-ready.webp',
    alt: 'A workspace ready for a review',
  },
  {
    label: 'Track your payout',
    src: '/images/payments-payouts/professional-bright-office.webp',
    alt: 'A professional at work in a bright office',
  },
];

export const PaymentsImageStrip: React.FC = () => <ImageStrip tiles={tiles} />;

export default PaymentsImageStrip;
