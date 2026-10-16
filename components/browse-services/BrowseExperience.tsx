'use client';

import React, { useState } from 'react';
import { PageSubNav } from '@/components/shared/PageSubNav';
import { BrowseHero } from './BrowseHero';
import { BrowseFamilies } from './BrowseFamilies';
import { BrowseOutcomes } from './BrowseOutcomes';
import { BrowseDirectory } from './BrowseDirectory';
import { BrowseProfessionals } from './BrowseProfessionals';
import { BrowseTrustRelated } from './BrowseTrustRelated';
import { BrowseDescribe } from './BrowseDescribe';
import { findService, type Outcome } from './data';

const navItems = [
  { label: 'Families', id: 'families' },
  { label: 'Outcomes', id: 'outcomes' },
  { label: 'Directory', id: 'directory' },
  { label: 'Professionals', id: 'professionals' },
  { label: 'Trust', id: 'trust' },
  { label: 'Related', id: 'related' },
  { label: 'Post a Requirement', id: 'post-requirement' },
  { label: 'Teams & Enterprise', id: 'teams-enterprise' },
  { label: 'FAQ', id: 'faq' },
];

const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const headerHeight = document.querySelector('header')?.offsetHeight ?? 80;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 56, behavior: 'smooth' });
};

/**
 * Holds the state shared by the interactive sections: directory filters and the
 * selected service that the professionals, related and requirement sections read.
 */
export const BrowseExperience: React.FC = () => {
  const [query, setQuery] = useState('');
  const [familyId, setFamilyId] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [selected, setSelected] = useState('CFO advisory');
  const service = findService(selected);

  const showDirectory = (next: { query?: string; familyId?: string | null; outcome?: Outcome | null }) => {
    setQuery(next.query ?? '');
    setFamilyId(next.familyId ?? null);
    setOutcome(next.outcome ?? null);
    scrollToId('directory');
  };

  const preview = (name: string) => {
    setSelected(name);
    scrollToId('professionals');
  };

  return (
    <>
      <BrowseHero onSearch={(q) => showDirectory({ query: q })} onFamily={(id) => showDirectory({ familyId: id })} />
      <PageSubNav items={navItems} />
      <BrowseFamilies onFamily={(id) => showDirectory({ familyId: id })} />
      <BrowseOutcomes onOutcome={(o) => showDirectory({ outcome: o })} onService={preview} />
      <BrowseDirectory
        query={query}
        onQuery={setQuery}
        familyId={familyId}
        onFamily={setFamilyId}
        outcome={outcome}
        onClearOutcome={() => setOutcome(null)}
        selected={selected}
        onPreview={preview}
      />
      <BrowseProfessionals service={service} />
      <BrowseTrustRelated service={service} onPreview={preview} />
      <BrowseDescribe service={service} />
    </>
  );
};

export default BrowseExperience;
