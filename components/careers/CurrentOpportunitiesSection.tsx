"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";

interface RoleOpportunity {
  id: string;
  title: string;
  team: string;
  employer: string;
  location: string;
  workMode: string;
  employmentType: string;
  postedDate: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

const OPPORTUNITIES_DATA: RoleOpportunity[] = [
  {
    id: "1",
    title: "[Approved role title] · 1",
    team: "Engineering",
    employer: "[Legal employer]",
    location: "[Approved location A]",
    workMode: "[Hybrid]",
    employmentType: "[Employment type]",
    postedDate: "Posted [date]",
    imageSrc: "/images/careers/10.png",
    imageAlt: "Software developer working in office",
    href: "#role-1",
  },
  {
    id: "2",
    title: "[Approved role title] · 2",
    team: "Product & Design",
    employer: "[Legal employer]",
    location: "[Approved location B]",
    workMode: "[On-site]",
    employmentType: "[Employment type]",
    postedDate: "Posted [date]",
    imageSrc: "/images/careers/11.png",
    imageAlt: "Product designer reviewing layouts",
    href: "#role-2",
  },
  {
    id: "3",
    title: "[Approved role title] · 3",
    team: "Trust & Operations",
    employer: "[Legal employer]",
    location: "[Approved location A]",
    workMode: "[Remote — if approved]",
    employmentType: "[Employment type]",
    postedDate: "Posted [date]",
    imageSrc: "/images/careers/12.png",
    imageAlt: "Operations lead reviewing compliance records",
    href: "#role-3",
  },
  {
    id: "4",
    title: "[Approved role title] · 4",
    team: "Engineering",
    employer: "[Legal employer]",
    location: "[Approved location B]",
    workMode: "[Hybrid]",
    employmentType: "[Employment type]",
    postedDate: "Posted [date]",
    imageSrc: "/images/careers/13.png",
    imageAlt: "Frontend engineer at workstation",
    href: "#role-4",
  },
  {
    id: "5",
    title: "[Approved role title] · 5",
    team: "Go-to-market",
    employer: "[Legal employer]",
    location: "[Approved location A]",
    workMode: "[On-site]",
    employmentType: "[Employment type]",
    postedDate: "Posted [date]",
    imageSrc: "/images/careers/14.png",
    imageAlt: "Go-to-market specialist reviewing strategy",
    href: "#role-5",
  },
];

export default function CurrentOpportunitiesSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTeam, setSelectedTeam] = useState("All teams");
  const [selectedLocation, setSelectedLocation] = useState("All locations");
  const [selectedWorkMode, setSelectedWorkMode] = useState(
    "Any (where approved)",
  );
  const [activeTab, setActiveTab] = useState<"published" | "no-roles">(
    "published",
  );

  const filteredRoles = OPPORTUNITIES_DATA.filter((role) => {
    const matchesSearch =
      role.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      role.team.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTeam =
      selectedTeam === "All teams" || role.team === selectedTeam;
    const matchesLocation =
      selectedLocation === "All locations" ||
      role.location === selectedLocation;
    const matchesWorkMode =
      selectedWorkMode === "Any (where approved)" ||
      role.workMode.includes(selectedWorkMode);

    return matchesSearch && matchesTeam && matchesLocation && matchesWorkMode;
  });

  return (
    <section
      id="open-roles"
      className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 antialiased text-[#111827]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                OPEN ROLES
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight leading-[1.08]">
              Current opportunities
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-sm leading-relaxed lg:text-right">
              Every field comes from the approved role registry — titles,
              employer, location and work mode below are template placeholders.
            </p>

            {/* Toggle Pill Buttons */}
            <div className="inline-flex items-center p-1 rounded-xl bg-[#F6F4EF] border border-black/10">
              <button
                type="button"
                onClick={() => setActiveTab("published")}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "published"
                    ? "bg-white text-[#111827] shadow-2xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                Roles published
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("no-roles")}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "no-roles"
                    ? "bg-white text-[#111827] shadow-2xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                No current roles
              </button>
            </div>
          </div>
        </div>

        {/* Master Registry Card */}
        <div className="bg-white rounded-[32px] border border-black/10 shadow-[0_4px_16px_#0000001A] overflow-hidden flex flex-col">
          {/* Top Filter Bar Area with Header BG #F6F4EF */}
          <div className="bg-[#F6F4EF] p-6 border-b border-black/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
            {/* Search Input */}
            <div className="lg:col-span-4 flex flex-col gap-1.5">
              <label className="font-mono text-[10px] font-bold tracking-widest text-[#111827] uppercase">
                Search roles
              </label>
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title or team"
                  className="w-full bg-white border border-black/10 rounded-xl px-3.5 py-2.5 text-xs text-[#111827] placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#0E5A44]/20 focus:border-[#0E5A44]"
                />
                <Search className="w-4 h-4 text-gray-400 absolute right-3 pointer-events-none" />
              </div>
            </div>

            {/* Team / Function Select */}
            <div className="lg:col-span-3 flex flex-col gap-1.5">
              <label className="font-mono text-[10px] font-bold tracking-widest text-[#111827] uppercase">
                Team / function
              </label>
              <select
                value={selectedTeam}
                onChange={(e) => setSelectedTeam(e.target.value)}
                className="w-full bg-white border border-black/10 rounded-xl px-3.5 py-2.5 text-xs text-[#111827] focus:outline-hidden focus:ring-2 focus:ring-[#0E5A44]/20 focus:border-[#0E5A44] cursor-pointer"
              >
                <option value="All teams">All teams</option>
                <option value="Engineering">Engineering</option>
                <option value="Product & Design">Product &amp; Design</option>
                <option value="Trust & Operations">
                  Trust &amp; Operations
                </option>
                <option value="Go-to-market">Go-to-market</option>
              </select>
            </div>

            {/* Location Select */}
            <div className="lg:col-span-3 flex flex-col gap-1.5">
              <label className="font-mono text-[10px] font-bold tracking-widest text-[#111827] uppercase">
                Location
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-white border border-black/10 rounded-xl px-3.5 py-2.5 text-xs text-[#111827] focus:outline-hidden focus:ring-2 focus:ring-[#0E5A44]/20 focus:border-[#0E5A44] cursor-pointer"
              >
                <option value="All locations">All locations</option>
                <option value="[Approved location A]">
                  [Approved location A]
                </option>
                <option value="[Approved location B]">
                  [Approved location B]
                </option>
              </select>
            </div>

            {/* Work Mode Select */}
            <div className="lg:col-span-2 flex flex-col gap-1.5">
              <label className="font-mono text-[10px] font-bold tracking-widest text-[#111827] uppercase">
                Work mode
              </label>
              <select
                value={selectedWorkMode}
                onChange={(e) => setSelectedWorkMode(e.target.value)}
                className="w-full bg-white border border-black/10 rounded-xl px-3.5 py-2.5 text-xs text-[#111827] focus:outline-hidden focus:ring-2 focus:ring-[#0E5A44]/20 focus:border-[#0E5A44] cursor-pointer"
              >
                <option value="Any (where approved)">
                  Any (where approved)
                </option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
                <option value="Remote">Remote</option>
              </select>
            </div>
          </div>

          {/* Subheader Status Bar */}
          <div className="px-6 py-3 border-b border-black/10 flex items-center justify-between text-xs text-gray-500 font-mono">
            <span>
              <strong className="text-[#111827]">{filteredRoles.length}</strong>{" "}
              roles &middot; Example registry data
            </span>
            <span>Sorted by most recently posted</span>
          </div>

          {/* Role Items Table List */}
          {activeTab === "published" && filteredRoles.length > 0 ? (
            <div className="flex flex-col divide-y divide-black/10 bg-white">
              {filteredRoles.map((role) => (
                <div
                  key={role.id}
                  className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center hover:bg-gray-50/80 transition-colors group"
                >
                  {/* Left Column: Image & Title/Team Info */}
                  <div className="lg:col-span-5 flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-gray-900 shrink-0 border border-black/10">
                      <Image
                        src={role.imageSrc}
                        alt={role.imageAlt}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#0E5A44] transition-colors">
                        {role.title}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {role.team} &middot; {role.employer}
                      </p>
                    </div>
                  </div>

                  {/* Middle Column: Location */}
                  <div className="lg:col-span-3 text-xs font-mono text-gray-600">
                    {role.location}
                  </div>

                  {/* Right Column: Attribute Badges & View Link */}
                  <div className="lg:col-span-4 flex items-center justify-between lg:justify-end gap-3 flex-wrap">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-mono text-gray-600 bg-gray-100 border border-black/10 px-2.5 py-1 rounded-full">
                        {role.workMode}
                      </span>
                      <span className="text-[10px] font-mono text-gray-600 bg-gray-100 border border-black/10 px-2.5 py-1 rounded-full">
                        {role.employmentType}
                      </span>
                      <span className="text-[10px] font-mono text-gray-500 bg-gray-50 border border-black/5 px-2.5 py-1 rounded-full">
                        {role.postedDate}
                      </span>
                    </div>

                    <Link
                      href={role.href}
                      className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#0E5A44] group-hover:text-[#0A4333] transition-colors shrink-0 ml-auto lg:ml-2"
                    >
                      <span>View role</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-xs sm:text-sm text-gray-500 font-mono">
              No current public roles match your filters or are active at this
              time.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
