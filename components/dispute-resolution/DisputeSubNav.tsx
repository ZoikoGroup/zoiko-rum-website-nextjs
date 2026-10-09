import React from 'react';
import { PageSubNav } from '@/components/shared/PageSubNav';

const navItems = [
  { label: 'Principles', id: 'principles' },
  { label: 'Issues', id: 'issues' },
  { label: 'How it works', id: 'how-it-works' },
  { label: 'Workspace', id: 'workspace' },
  { label: 'Filing', id: 'filing' },
  { label: 'Evidence', id: 'evidence' },
  { label: 'Payment', id: 'payment' },
  { label: 'Routes', id: 'routes' },
  { label: 'Safeguards', id: 'safeguards' },
  { label: 'Enterprise', id: 'enterprise' },
  { label: 'Record', id: 'record' },
  { label: 'FAQ', id: 'faq' },
];

export const DisputeSubNav: React.FC = () => <PageSubNav items={navItems} />;

export default DisputeSubNav;
