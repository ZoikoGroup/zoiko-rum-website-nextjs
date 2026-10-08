'use client';

import React, { useState, useEffect } from 'react';

const navItems = [
  { label: 'Governs', id: 'governs' },
  { label: 'Policy Profile', id: 'profile' },
  { label: 'How it Works', id: 'how-it-works' },
  { label: 'Rule Builder', id: 'rule-builder' },
  { label: 'Eligibility', id: 'eligibility' },
  { label: 'Authority', id: 'authority' },
  { label: 'Projection', id: 'projection' },
  { label: 'Exceptions', id: 'exceptions' },
  { label: 'Explainability', id: 'explainability' },
  { label: 'Enterprise Model', id: 'enterprise-model' },
  { label: 'Responsible AI', id: 'responsible-ai' },
  { label: 'FAQ', id: 'faq' },
];

export const PolicyEngineSubNav: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('governs');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveId(id);
    }
  };

  return (
    <div className="sticky top-20 z-30 w-full bg-stone-100/95 backdrop-blur-md border-b border-stone-300">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 py-2 overflow-x-auto no-scrollbar">
          <div className="text-zinc-500 text-xs font-mono uppercase tracking-wider shrink-0 pr-2 border-r border-stone-300">
            ON THIS PAGE
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className={`relative px-3 py-2 text-sm transition-colors whitespace-nowrap rounded-lg ${
                    isActive
                      ? 'text-gray-900 font-semibold'
                      : 'text-gray-600 hover:text-gray-900 font-normal'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-teal-800 rounded-full" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
