"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function AboutCtaBanner() {
  return (
    <section className="relative w-full bg-[#0E1726] py-20 text-white overflow-hidden border-t border-white/10">
      {/* Background glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 relative z-10 text-center">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-6">
          <ShieldCheck className="w-4 h-4" />
          <span>Governed Professional Commerce</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 max-w-3xl mx-auto leading-tight">
          Professional services, governed from discovery to completion.
        </h2>

        <p className="text-zinc-300 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Start with clear scopes, verified credentials, and escrow-grade payment protection. Build durable engagements on evidence, not assumption.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/marketplace"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-bold text-base transition-colors shadow-lg shadow-emerald-900/30"
          >
            <span>Find Professionals</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </Link>
          <Link
            href="/professionals"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/40 hover:border-white text-white font-semibold text-base transition-colors hover:bg-white/5"
          >
            Join as a Professional
          </Link>
        </div>

      </div>
    </section>
  );
}
