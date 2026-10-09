import React from 'react';
import { PageSubNav } from '@/components/shared/PageSubNav';

const navItems = [
  { label: 'Overview', id: 'overview' },
  { label: 'How it works', id: 'how-it-works' },
  { label: 'Workspace', id: 'workspace' },
  { label: 'Release conditions', id: 'release-conditions' },
  { label: 'Perspectives', id: 'perspectives' },
  { label: 'Holds & disputes', id: 'holds' },
  { label: 'Enterprise', id: 'enterprise' },
  { label: 'Market & legal', id: 'market' },
  { label: 'Record', id: 'record' },
  { label: 'FAQ', id: 'faq' },
];

export const EscrowSubNav: React.FC = () => <PageSubNav items={navItems} />;

export default EscrowSubNav;
