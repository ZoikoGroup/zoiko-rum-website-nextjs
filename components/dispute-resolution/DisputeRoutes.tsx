import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/SectionHeader';

interface Route {
  tag: string;
  title: string;
  body: string;
  link: string;
  href: string;
  image?: { src: string; alt: string };
}

const featured: Route[] = [
  {
    tag: 'Only where supported',
    title: 'Direct resolution / clarification',
    body: 'Party-to-party clarification before escalation, when the governing process supports it.',
    link: 'Continue discussion',
    href: '/contact',
    image: { src: '/images/dispute-resolution/two-people-clarifying.webp', alt: 'Two people clarifying a deliverable at their laptops' },
  },
  {
    tag: 'Neutral wording',
    title: 'Platform-facilitated review',
    body: 'What the platform reviews and what authority it has are stated only where approved.',
    link: 'Review process',
    href: '#how-it-works',
    image: { src: '/images/dispute-resolution/facilitated-review-session.webp', alt: 'A facilitated review session in a meeting room' },
  },
];

const others: Route[] = [
  {
    tag: 'From approved terms',
    title: 'Mediation',
    body: 'Provider or process, cost responsibility and consequences come only from approved terms and configuration.',
    link: 'See mediation terms',
    href: '/contact',
  },
  {
    tag: 'Actual route name',
    title: 'Other resolution route',
    body: 'The approved route name is shown — never an inferred “arbitration” or “binding decision.”',
    link: 'View applicable process',
    href: '#how-it-works',
  },
  {
    tag: 'No legal advice',
    title: 'External / legal route',
    body: 'If governing terms direct parties elsewhere, the handoff is explained without legal advice.',
    link: 'View terms / Get support',
    href: '/contact',
  },
];

const RouteBody: React.FC<{ route: Route }> = ({ route }) => (
  <div className="p-5 sm:p-6 flex flex-col flex-1">
    <span className="w-fit px-2 py-0.5 rounded-md border border-dashed border-[#D9D2C5] text-[#6B7280] text-[10px] font-mono uppercase tracking-wide">
      {route.tag}
    </span>
    <h3 className="mt-3 text-[#0F151B] text-lg sm:text-xl font-medium">{route.title}</h3>
    <p className="mt-2 text-[#5A6169] text-sm leading-6 flex-1">{route.body}</p>
    <Link href={route.href} className="mt-5 inline-flex items-center gap-2 text-[#0F151B] text-sm font-medium hover:text-[#0B6E69] transition-colors">
      {route.link}
      <ArrowRight className="w-4 h-4 text-[#0B6E69]" />
    </Link>
  </div>
);

export const DisputeRoutes: React.FC = () => {
  return (
    <section id="routes" className="bg-[#F6F5F2] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Resolution routes"
          title="The route that applies"
          accent="— and only that one."
          aside="No case is assumed to receive mediation, arbitration or platform adjudication."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-4">
          {featured.map((route) => (
            <div key={route.title} className="bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] overflow-hidden flex flex-col">
              {route.image && (
                <div className="relative h-44 sm:h-48 bg-stone-300">
                  <Image src={route.image.src} alt={route.image.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                </div>
              )}
              <RouteBody route={route} />
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {others.map((route) => (
            <div key={route.title} className="bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E6E1D8] flex flex-col">
              <RouteBody route={route} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DisputeRoutes;
