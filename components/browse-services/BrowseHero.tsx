'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Search, ShieldCheck } from 'lucide-react';
import { families } from './data';

interface BrowseHeroProps {
  onSearch: (query: string) => void;
  onFamily: (familyId: string) => void;
}

export const BrowseHero: React.FC<BrowseHeroProps> = ({ onSearch, onFamily }) => {
  const [query, setQuery] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <section className="bg-[#F6F5F2] pt-10 sm:pt-14 pb-16 overflow-hidden">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-[920px] mx-auto flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-2.5 mb-5 text-[#0B6E69]">
            <span className="w-4 h-px bg-[#0B6E69]" />
            <span className="text-xs font-mono uppercase tracking-widest">Professional services</span>
          </div>
          <h1 className="text-[#0F151B] text-[40px] sm:text-6xl xl:text-7xl font-semibold tracking-tight leading-[1.02] mb-5">
            Expertise for the work <span className="text-[#0B6E69]">that matters.</span>
          </h1>
          <p className="max-w-[710px] text-[#5A6169] text-base sm:text-lg leading-7 mb-8">
            Browse professional services by outcome or discipline, understand where each service fits, and move
            directly to relevant professionals, firms or a structured requirement.
          </p>

          {/* Search */}
          <form
            onSubmit={submit}
            role="search"
            className="w-full max-w-[720px] p-2 bg-white rounded-3xl sm:rounded-full outline outline-1 outline-offset-[-1px] outline-[#0F151B]/10 shadow-[0px_30px_60px_-36px_rgba(15,21,27,0.45)] flex flex-col sm:flex-row gap-2"
          >
            <label className="flex-1 h-12 px-3 flex items-center gap-2.5">
              <Search className="w-5 h-5 text-[#6B7280] shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What do you need help with?"
                aria-label="What do you need help with?"
                className="flex-1 bg-transparent text-base text-[#0F151B] placeholder:text-[#6B7280] outline-none"
              />
            </label>
            <button
              type="submit"
              className="min-h-12 px-6 bg-[#0B6E69] hover:bg-[#095c58] text-white text-base font-medium rounded-full transition-colors"
            >
              Search Services
            </button>
          </form>

          <div className="mt-5 flex flex-wrap justify-center items-center gap-x-5 gap-y-2">
            <Link
              href="/find-professionals"
              className="min-h-11 px-5 bg-white hover:bg-stone-50 text-[#0F151B] text-base font-medium rounded-[10px] outline outline-1 outline-offset-[-1px] outline-[#D9D2C5] inline-flex items-center transition-colors"
            >
              Find Professionals
            </Link>
            <a href="#post-requirement" className="min-h-11 inline-flex items-center gap-2 text-[#0F151B] text-base hover:text-[#0B6E69] transition-colors">
              Post a Requirement
              <ArrowRight className="w-4 h-4 text-[#0B6E69]" />
            </a>
          </div>

          <p className="mt-5 flex items-center gap-2 text-[#5A6169] text-xs sm:text-sm">
            <ShieldCheck className="w-4 h-4 text-[#0B6E69] shrink-0" />
            Verification and eligibility details appear on professional and firm profiles.
          </p>
        </motion.div>

        {/* Overlapping family cards (scroll on small screens) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mt-12 sm:mt-16 flex gap-3 lg:gap-0 overflow-x-auto no-scrollbar lg:overflow-visible lg:justify-center pb-4"
        >
          {families.map((f, idx) => (
            <button
              key={f.id}
              type="button"
              onClick={() => onFamily(f.id)}
              className={`group relative shrink-0 w-40 sm:w-44 h-56 sm:h-64 rounded-[22px] overflow-hidden border-4 border-white bg-stone-300 shadow-[0px_24px_40px_-24px_rgba(15,21,27,0.55)] transition-transform hover:-translate-y-2 lg:w-[190px] ${
                idx > 0 ? 'lg:-ml-10' : ''
              } ${idx === 4 ? 'lg:-translate-y-1 lg:z-10' : ''}`}
            >
              <Image src={f.image} alt="" fill className="object-cover" sizes="190px" />
              <span className="absolute inset-0 bg-linear-to-t from-[#10161C]/85 via-[#10161C]/10 to-transparent" />
              <span className="absolute left-3 right-3 bottom-3 text-left text-white text-sm font-medium leading-5">{f.name}</span>
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BrowseHero;
