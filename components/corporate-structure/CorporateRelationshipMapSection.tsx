"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Building2, Globe, ShoppingBag, Users } from "lucide-react";

interface RelationshipNode {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ElementType;
  connectorAbove?: string;
  nodeTypeTag: string;
  description: string;
  mustNotImply: string;
}

const RELATIONSHIP_NODES: RelationshipNode[] = [
  {
    id: "zoiko-group",
    title: "Zoiko Group",
    subtitle: "Group context",
    badge: "Context",
    icon: Globe,
    nodeTypeTag: "CONTEXT NODE",
    description:
      "Parent corporate umbrella group referenced in public disclosures.",
    mustNotImply:
      "Direct contractual counterparty or operational operator for platform users.",
  },
  {
    id: "zoiko-tech",
    title: "Zoiko Tech Inc.",
    subtitle: "Legal operator",
    badge: "Operator",
    icon: Building2,
    connectorAbove: "GROUP AFFILIATION",
    nodeTypeTag: "OPERATOR NODE",
    description: "Legal operator of Zoikorum per approved public sources.",
    mustNotImply: "Employer or counterparty status for every transaction.",
  },
  {
    id: "zoikorum-brand",
    title: "Zoikorum™",
    subtitle: "Marketplace / platform",
    badge: "Brand",
    icon: ShoppingBag,
    connectorAbove: "OPERATES",
    nodeTypeTag: "BRAND NODE",
    description:
      "Public marketplace brand and digital platform service environment.",
    mustNotImply: "Independent legal corporation distinct from Zoiko Tech Inc.",
  },
  {
    id: "independent-providers",
    title: "Independent professionals & firms",
    subtitle: "Deliver the professional services",
    badge: "Independent",
    icon: Users,
    nodeTypeTag: "MARKETPLACE PROVIDER ZONE",
    description:
      "Third-party service providers and firms offering solutions on the marketplace.",
    mustNotImply:
      "Subsidiary, employee, or agent status within Zoiko Tech Inc.",
  },
];

export default function CorporateRelationshipMapSection() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("zoiko-tech");

  const currentNode =
    RELATIONSHIP_NODES.find((n) => n.id === selectedNodeId) ||
    RELATIONSHIP_NODES[1];

  return (
    <section
      id="corporate-relationship-map"
      className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 lg:px-12 antialiased"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#0E5A44]" />
              <span className="text-xs font-semibold tracking-widest text-[#0E5A44] uppercase font-mono">
                CORPORATE RELATIONSHIP MAP
              </span>
            </div>

            <h2 className="text-4xl sm:text-[52px] lg:text-[54px] font-semibold tracking-tight text-[#111827] leading-[1.08] max-w-2xl">
              Role and affiliation <br />
              <span className="text-[#0E5A44]">— not an org chart.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B7280] font-normal max-w-xs leading-relaxed">
            Select a node or connector to see what it means — and what it must
            not imply. Connector labels are always shown.
          </p>
        </div>

        {/* Master Interactive Panel Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Diagram Box: Interactive Node Stack */}
          <div className="lg:col-span-6 bg-[#FFFFFF] rounded-[32px] p-6 sm:p-8 border border-black/10 shadow-[0_4px_12px_#0000001A] flex flex-col gap-4">
            {/* Node 1: Zoiko Group */}
            <button
              type="button"
              onClick={() => setSelectedNodeId("zoiko-group")}
              className={`flex items-center justify-between w-full p-4 rounded-2xl border transition-all cursor-pointer ${
                selectedNodeId === "zoiko-group"
                  ? "bg-white border-[#0E5A44] ring-2 ring-[#0E5A44] shadow-md"
                  : "bg-white border-black/10 hover:border-black/20"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-[#111827]">
                  <Globe className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-bold text-[#111827]">
                    Zoiko Group
                  </h3>
                  <p className="text-xs text-[#6B7280]">Group context</p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-medium text-gray-500 bg-gray-100 border border-black/5 px-2.5 py-1 rounded-full">
                Context
              </span>
            </button>

            {/* Connector Label 1 */}
            <div className="flex items-center justify-center relative py-0.5">
              <div className="absolute inset-x-12 h-px bg-dashed border-b border-dashed border-black/20" />
              <span className="relative z-10 bg-[#FFFFFF] px-3 font-mono text-[9.5px] font-bold text-[#6B7280] uppercase tracking-wider">
                GROUP AFFILIATION
              </span>
            </div>

            {/* Node 2: Zoiko Tech Inc. */}
            <button
              type="button"
              onClick={() => setSelectedNodeId("zoiko-tech")}
              className={`flex items-center justify-between w-full p-4 rounded-2xl border transition-all cursor-pointer ${
                selectedNodeId === "zoiko-tech"
                  ? "bg-white border-[#0E5A44] ring-2 ring-[#0E5A44] shadow-md"
                  : "bg-white border-black/10 hover:border-black/20"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#0E5A44] flex items-center justify-center text-white">
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-bold text-[#111827]">
                    Zoiko Tech Inc.
                  </h3>
                  <p className="text-xs text-[#6B7280]">Legal operator</p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold text-[#0E5A44] bg-[#E1EDE8] border border-black/5 px-2.5 py-1 rounded-full">
                Operator
              </span>
            </button>

            {/* Connector Label 2 */}
            <div className="flex items-center justify-center relative py-0.5">
              <div className="absolute inset-x-12 h-px border-b border-dashed border-black/20" />
              <span className="relative z-10 bg-[#FFFFFF] px-3 font-mono text-[9.5px] font-bold text-[#6B7280] uppercase tracking-wider">
                OPERATES
              </span>
            </div>

            {/* Node 3: Zoikorum Brand */}
            <button
              type="button"
              onClick={() => setSelectedNodeId("zoikorum-brand")}
              className={`flex items-center justify-between w-full p-4 rounded-2xl border transition-all cursor-pointer ${
                selectedNodeId === "zoikorum-brand"
                  ? "bg-white border-[#0E5A44] ring-2 ring-[#0E5A44] shadow-md"
                  : "bg-white border-black/10 hover:border-black/20"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-[#111827]">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-bold text-[#111827]">
                    Zoikorum™
                  </h3>
                  <p className="text-xs text-[#6B7280]">
                    Marketplace / platform
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-medium text-gray-500 bg-gray-100 border border-black/5 px-2.5 py-1 rounded-full">
                Brand
              </span>
            </button>

            {/* Separate Zone Box for Marketplace Providers */}
            <div className="mt-2 p-4 rounded-2xl border border-dashed border-black/20 bg-[#FCFBF9] flex flex-col gap-3">
              <span className="font-mono text-[9px] font-bold text-[#6B7280] tracking-widest uppercase">
                MARKETPLACE PROVIDERS &middot; SEPARATE ZONE &middot; NO
                ORG-CHART CONNECTOR
              </span>

              {/* Node 4: Independent Professionals */}
              <button
                type="button"
                onClick={() => setSelectedNodeId("independent-providers")}
                className={`flex items-center justify-between w-full p-3.5 rounded-xl border transition-all cursor-pointer ${
                  selectedNodeId === "independent-providers"
                    ? "bg-white border-[#0E5A44] ring-2 ring-[#0E5A44] shadow-md"
                    : "bg-white border-black/10 hover:border-black/20"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-[#111827]">
                    <Users className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-bold text-[#111827]">
                      Independent professionals &amp; firms
                    </h4>
                    <p className="text-[11px] text-[#6B7280]">
                      Deliver the professional services
                    </p>
                  </div>
                </div>
                <span className="text-[9.5px] font-mono font-medium text-gray-500 bg-gray-100 border border-black/5 px-2 py-0.5 rounded-full">
                  Independent
                </span>
              </button>
            </div>
          </div>

          {/* Right Preview Card: Image Background with Selected Node Callout */}
          <div className="lg:col-span-6 relative w-full min-h-[460px] rounded-[32px] overflow-hidden border border-black/10 shadow-[0_4px_12px_#0000001A] bg-gray-900 flex flex-col justify-end p-6 sm:p-8">
            {/* Background Image using /images/corporate/6.png */}
            <Image
              src="/images/corporate/6.png"
              alt="Professional developer analyzing corporate relationship mapping nodes"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />

            {/* Bottom Glassmorphism Selected Node Panel */}
            <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-black/10 shadow-xl flex flex-col gap-3">
              <span className="font-mono text-[10px] font-bold tracking-widest text-[#0E5A44] uppercase">
                {currentNode.nodeTypeTag}
              </span>

              <h3 className="text-lg sm:text-xl font-bold text-[#111827]">
                {currentNode.title}
              </h3>

              <p className="text-xs sm:text-[13px] text-[#4B5563] font-normal leading-relaxed">
                {currentNode.description}
              </p>

              {/* Must Not Imply Highlight Box */}
              <div className="bg-[#FEF3C7]/80 border border-amber-200/80 rounded-xl p-3 text-xs text-[#92400E] leading-relaxed">
                <strong className="font-semibold">Must not imply:</strong>{" "}
                {currentNode.mustNotImply}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
