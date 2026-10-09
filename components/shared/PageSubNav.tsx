'use client';

import React, { useState, useEffect } from 'react';

export interface PageSubNavItem {
  label: string;
  id: string;
}

interface PageSubNavProps {
  items: PageSubNavItem[];
}

export const PageSubNav: React.FC<PageSubNavProps> = ({ items }) => {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (let i = items.length - 1; i >= 0; i--) {
        const el = document.getElementById(items[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(items[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [items]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const headerHeight = document.querySelector('header')?.offsetHeight ?? 80;
      const y = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 56;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveId(id);
    }
  };

  return (
    <div className="sticky top-16 sm:top-20 lg:top-24 z-30 w-full bg-white/95 backdrop-blur-md border-y border-[#E6E1D8]">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1 py-1 overflow-x-auto no-scrollbar">
          <div className="hidden sm:block text-[#6B7280] text-xs font-mono uppercase tracking-wide shrink-0 pr-2.5">
            On this page
          </div>
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`min-h-11 px-3 inline-flex items-center text-sm whitespace-nowrap rounded-lg transition-colors ${
                  isActive
                    ? 'text-[#0F151B] font-semibold'
                    : 'text-[#5A6169] hover:text-[#0F151B]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PageSubNav;
