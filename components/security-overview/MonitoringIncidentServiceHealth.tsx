import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function MonitoringIncidentServiceHealth() {
  return (
    <section
      id="service-health"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
            <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
              MONITORING, INCIDENT & SERVICE HEALTH
            </span>
          </div>

          <h2 className="text-4xl sm:text-[54px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
            Security architecture{" "}
            <span className="text-[#0E5A44]">is not live service health.</span>
          </h2>
        </div>

        {/* 2-Column Comparison Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Architecture & Assurance */}
          <div className="relative w-full min-h-[380px] sm:min-h-[420px] rounded-[32px] overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-6 sm:p-8 bg-gray-900 group">
            {/* Background Image */}
            <Image
              src="/images/sec/12.png"
              alt="Architectural workspace interior representing static assurance"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            {/* Bottom Content Group */}
            <div className="relative z-10 flex flex-col items-start">
              <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase font-mono mb-2">
                THIS PAGE
              </span>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                Architecture & assurance
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed max-w-md">
                Explains how security is structured — static, scoped and
                source-linked. It never declares real-time operational state.
              </p>
            </div>
          </div>

          {/* Card 2: Service Status & Live Incident Communications */}
          <div className="relative w-full min-h-[380px] sm:min-h-[420px] rounded-[32px] overflow-hidden shadow-md border border-black/10 flex flex-col justify-end p-6 sm:p-8 bg-gray-900 group">
            {/* Background Image */}
            <Image
              src="/images/sec/13.png"
              alt="Night office setting representing ongoing service status monitoring"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

            {/* Bottom Content Group */}
            <div className="relative z-10 flex flex-col items-start">
              <span className="text-[10px] font-bold tracking-widest text-[#9ED6CF] uppercase font-mono mb-2">
                SERVICE STATUS
              </span>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                Current availability & incidents
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed mb-6 max-w-md">
                Use Service Status for current availability and approved
                incident communications.
              </p>

              <Link
                href="/service-status"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#111827] text-xs font-bold px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                Service Status
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
