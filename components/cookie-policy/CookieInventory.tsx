"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";

interface TechRow {
  name: string;
  type: string;
  provider: string;
  purpose: string;
  category: string;
  duration: string;
  durationNote?: string;
  choiceEffect: string;
  status: "Current" | "Scheduled";
}

const inventoryRows: TechRow[] = [
  {
    name: "[Technology name 1]",
    type: "Cookie",
    provider: "[First-party]",
    purpose: "[Approved purpose]",
    category: "[Category A]",
    duration: "[Duration]",
    choiceEffect: "Required",
    status: "Current",
  },
  {
    name: "[Technology name 2]",
    type: "Local storage",
    provider: "[First-party]",
    purpose: "[Approved purpose]",
    category: "[Category A]",
    duration: "[Duration]",
    choiceEffect: "Required",
    status: "Current",
  },
  {
    name: "[Technology name 3]",
    type: "Cookie",
    provider: "[Approved provider]",
    purpose: "[Approved purpose]",
    category: "[Category B]",
    duration: "Not published in current source",
    durationNote: "italic",
    choiceEffect: "Affected by user choice",
    status: "Current",
  },
  {
    name: "[Technology name 4]",
    type: "Pixel / tag",
    provider: "[Approved provider]",
    purpose: "[Approved purpose]",
    category: "[Category B]",
    duration: "[Duration]",
    choiceEffect: "Affected by user choice",
    status: "Scheduled",
  },
  {
    name: "[Technology name 5]",
    type: "SDK",
    provider: "[Approved provider]",
    purpose: "[Approved purpose]",
    category: "[Category C]",
    duration: "[Duration]",
    choiceEffect: "Affected by user choice",
    status: "Current",
  },
  {
    name: "[Technology name 6]",
    type: "Embedded content",
    provider: "[Approved provider]",
    purpose: "[Approved purpose]",
    category: "[Category C]",
    duration: "[Duration]",
    choiceEffect: "Affected by user choice",
    status: "Current",
  },
];

export default function CookieInventory() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All categories");
  const [selectedEffect, setSelectedEffect] = useState("Any");

  const filtered = inventoryRows.filter((row) => {
    const matchesSearch =
      row.name.toLowerCase().includes(search.toLowerCase()) ||
      row.provider.toLowerCase().includes(search.toLowerCase()) ||
      row.purpose.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All categories" || row.category.includes(selectedCategory);

    const matchesEffect =
      selectedEffect === "Any" || row.choiceEffect.toLowerCase().includes(selectedEffect.toLowerCase());

    return matchesSearch && matchesCategory && matchesEffect;
  });

  return (
    <section id="inventory" className="relative w-full bg-[#FAF9F5] text-[#0D1C27] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 lg:py-16 border-b border-gray-200/60">
      {/* ============================================================== */}
      {/* DESKTOP VIEW (hidden on mobile, visible on lg and above)      */}
      {/* ============================================================== */}
      <div className="hidden lg:flex flex-col gap-8 max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="text-[#5A6A78] text-xs sm:text-[13px] font-semibold tracking-wider uppercase font-mono">
            — TECHNOLOGY INVENTORY
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1C27] leading-[1.12]">
            The record,{" "}
            <span className="text-[#0B6657]">row by row.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6A78] leading-relaxed mt-2">
            The table below is generated from the current approved registry. Availability categories and choices can vary by service, context and applicable rules.
          </p>
        </div>

        {/* Filter Card with 3 Inputs */}
        <div className="w-full bg-[#F3F2EE] rounded-2xl border border-gray-200/80 p-5 sm:p-6 flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            {/* Search Input (6 cols) */}
            <div className="md:col-span-6 flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono">
                Search technologies
              </label>
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Name, provider or purpose"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl pl-9 pr-3 py-2.5 text-xs sm:text-[13px] text-[#0D1C27] placeholder:text-gray-400 focus:outline-none focus:border-[#0B6657]"
                />
              </div>
            </div>

            {/* Category Select (3 cols) */}
            <div className="md:col-span-3 flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs sm:text-[13px] text-[#0D1C27] focus:outline-none focus:border-[#0B6657] cursor-pointer"
              >
                <option value="All categories">All categories</option>
                <option value="Category A">Category A</option>
                <option value="Category B">Category B</option>
                <option value="Category C">Category C</option>
              </select>
            </div>

            {/* Choice Effect Select (3 cols) */}
            <div className="md:col-span-3 flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono">
                Choice effect
              </label>
              <select
                value={selectedEffect}
                onChange={(e) => setSelectedEffect(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs sm:text-[13px] text-[#0D1C27] focus:outline-none focus:border-[#0B6657] cursor-pointer"
              >
                <option value="Any">Any</option>
                <option value="Required">Required</option>
                <option value="Affected by user choice">Affected by user choice</option>
              </select>
            </div>
          </div>

          <div className="text-[11px] text-[#8A9BA8] pt-2 border-t border-gray-200/60 font-mono">
            {filtered.length} of {inventoryRows.length} shown · example registry view
          </div>
        </div>

        {/* Table View */}
        <div className="w-full bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[850px]">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/50 text-[10px] sm:text-[11px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono">
                <th className="py-3.5 px-4 font-semibold">TECHNOLOGY</th>
                <th className="py-3.5 px-4 font-semibold">PROVIDER</th>
                <th className="py-3.5 px-4 font-semibold">PURPOSE</th>
                <th className="py-3.5 px-4 font-semibold">CATEGORY</th>
                <th className="py-3.5 px-4 font-semibold">DURATION</th>
                <th className="py-3.5 px-4 font-semibold">CHOICE EFFECT</th>
                <th className="py-3.5 px-4 font-semibold">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs sm:text-[13px]">
              {filtered.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 px-4 align-top">
                    <div className="font-bold text-[#0D1C27]">{row.name}</div>
                    <div className="text-[11px] text-[#7A8B99] font-mono mt-0.5">{row.type}</div>
                  </td>
                  <td className="py-4 px-4 text-[#5A6A78] align-top">
                    {row.provider}
                  </td>
                  <td className="py-4 px-4 text-[#5A6A78] align-top">
                    {row.purpose}
                  </td>
                  <td className="py-4 px-4 text-[#5A6A78] align-top">
                    {row.category}
                  </td>
                  <td className="py-4 px-4 align-top">
                    {row.durationNote ? (
                      <span className="text-[#A27339] italic text-xs">
                        {row.duration}
                      </span>
                    ) : (
                      <span className="text-[#5A6A78]">{row.duration}</span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-[#5A6A78] align-top">
                    {row.choiceEffect}
                  </td>
                  <td className="py-4 px-4 align-top">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        row.status === "Current"
                          ? "bg-[#EAF5EE] text-[#0B6657] border border-[#BCE8D3]"
                          : "bg-[#FEF6E7] text-[#C47D1C] border border-[#F6E1B6]"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MOBILE VIEW (visible on mobile, hidden on lg and above)        */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full max-w-md mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-6">
          <span className="text-[#0B6657] text-xs font-semibold tracking-wider uppercase font-mono">
            — TECHNOLOGY INVENTORY
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D1C27] leading-snug">
            The record,{" "}
            <span className="text-[#0B6657]">row by row.</span>
          </h2>
          <p className="text-xs text-[#5A6A78] leading-relaxed mt-1">
            The table below is generated from the current approved registry. Availability, categories and choices can vary by service, context and applicable rules.
          </p>
        </div>

        {/* Unified Mobile Card with Filters + 3-col Table */}
        <div className="w-full bg-[#F3F2EE] rounded-2xl border border-gray-200/80 p-4 sm:p-5 flex flex-col gap-3.5 mb-2">
          {/* Search */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono">
              Search technologies
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Name, provider or purpose"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl pl-8 pr-3 py-2 text-xs text-[#0D1C27] placeholder:text-gray-400 focus:outline-none focus:border-[#0B6657]"
              />
            </div>
          </div>

          {/* Category */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs text-[#0D1C27] focus:outline-none focus:border-[#0B6657]"
            >
              <option value="All categories">All categories</option>
              <option value="Category A">Category A</option>
              <option value="Category B">Category B</option>
              <option value="Category C">Category C</option>
            </select>
          </div>

          {/* Choice effect */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono">
              Choice effect
            </label>
            <select
              value={selectedEffect}
              onChange={(e) => setSelectedEffect(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs text-[#0D1C27] focus:outline-none focus:border-[#0B6657]"
            >
              <option value="Any">Any</option>
              <option value="Required">Required</option>
              <option value="Affected by user choice">Affected by user choice</option>
            </select>
          </div>

          <div className="text-[10px] text-[#8A9BA8] pt-1.5 border-t border-gray-200/60 font-mono">
            {filtered.length} of {inventoryRows.length} shown · example registry view
          </div>

          {/* Compact 3-col Table */}
          <div className="w-full bg-white rounded-xl border border-gray-200/80 overflow-hidden shadow-2xs">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/70 text-[9px] font-bold text-[#8A9BA8] uppercase tracking-wider font-mono">
                  <th className="py-2.5 px-3">TECHNOLOGY</th>
                  <th className="py-2.5 px-2">PROVIDER</th>
                  <th className="py-2.5 px-2.5">PURPOSE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/50">
                    <td className="py-3 px-3 align-top">
                      <div className="font-bold text-[#0D1C27] text-[11px] leading-tight">
                        {row.name}
                      </div>
                      <div className="text-[9px] text-[#7A8B99] font-mono mt-0.5">
                        {row.type}
                      </div>
                    </td>
                    <td className="py-3 px-2 text-[10px] text-[#5A6A78] align-top leading-tight">
                      {row.provider}
                    </td>
                    <td className="py-3 px-2.5 text-[10px] text-[#5A6A78] align-top leading-tight">
                      {row.purpose}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
