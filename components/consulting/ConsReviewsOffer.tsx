import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function ConsReviewsOffer() {
  return (
    <section
      id="reviews"
      className="w-full bg-[#F7F5F0] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Reviews & Reputation */}
          <div className="relative w-full min-h-[360px] rounded-[32px] overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-6 sm:p-8 bg-gray-900 group">
            <Image
              src="/images/tech/14.png"
              alt="Professionals reviewing work in modern meeting space"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            <div className="relative z-10 flex flex-col items-start">
              <span className="text-[10px] font-bold tracking-widest text-[#9ED6CF] uppercase font-mono mb-2">
                REVIEWS & REPUTATION
              </span>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Experience evidence, in context
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed">
                No fabricated ratings, client logos, trophy imagery or savings
                claims.
              </p>
            </div>
          </div>

          {/* Card 2: Offer Consulting Services */}
          <div className="relative w-full min-h-[360px] rounded-[32px] overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-6 sm:p-8 bg-gray-900 group">
            <Image
              src="/images/tech/24.png"
              alt="Team of consultants collaborating around a table"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            <div className="relative z-10 flex flex-col items-start">
              <span className="text-[10px] font-bold tracking-widest text-[#9ED6CF] uppercase font-mono mb-2">
                FOR CONSULTANTS & FIRMS
              </span>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Offer consulting services
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed mb-6">
                Join, verify what applies, and publish services in the approved
                taxonomy.
              </p>

              <Link
                href="/become-a-professional"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#111827] text-xs font-bold px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                Become a Professional
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
