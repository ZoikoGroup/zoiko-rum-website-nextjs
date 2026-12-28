"use client";

import Link from "next/link";
import type { AssistantAnswer } from "@/lib/assistant/types";
import {
  ChevronRightIcon,
} from "./icons";
import { PlanCard } from "./PlanCard";

type PlanTier = "Essentials" | "Business" | "Enterprise";

type PlanDetails = {
  tier: PlanTier;
  name: string;
  monthlyPrice?: string;
  annualPrice?: string;
  users: string;
  features: string[];
  limits?: {
    storage?: string;
    projects?: string;
    other?: string;
  };
  benefits: string[];
  suitableFor: string;
};

const PLAN_DATA: Record<PlanTier, PlanDetails> = {
  Essentials: {
    tier: "Essentials",
    name: "Essentials",
    monthlyPrice: "0",
    annualPrice: undefined,
    users: "1 user",
    features: [
      "Discovery and shortlisting of professionals",
      "Submit and receive proposals",
      "Eligibility checks before work begins",
      "Contract before work starts",
      "Dispute intake and engagement record",
      "5% platform fee on eligible professional fees",
    ],
    benefits: [
      "Free to start — no monthly subscription",
      "Low-risk discovery for individuals and occasional buyers",
      "Formal contracts protect both parties",
    ],
    suitableFor: "Individuals and occasional buyers",
  },
  Business: {
    tier: "Business",
    name: "Business",
    monthlyPrice: "199",
    annualPrice: undefined,
    users: "Unlimited users",
    features: [
      "Everything in Essentials",
      "Shared workspaces and team roles",
      "Multi-step approval chains",
      "Budgets and cost centers",
      "Reports and engagement summaries",
      "Consolidated engagement invoices",
      "3% platform fee on eligible professional fees",
    ],
    benefits: [
      "Team collaboration tools",
      "Cost center tracking and reporting",
      "Scalable for growing teams",
      "Lower platform fee at higher spend",
    ],
    suitableFor: "Teams that need control",
  },
  Enterprise: {
    tier: "Enterprise",
    name: "Enterprise",
    monthlyPrice: undefined,
    annualPrice: undefined,
    users: "Custom",
    features: [
      "Everything in Essentials and Business",
      "Custom roles and approval policies",
      "Budgets and cost centers with granular controls",
      "Consolidated invoices",
      "Custom template and policy controls",
      "SSO/SCIM user provisioning (where available)",
      "On-request legal and compliance due-diligence pack",
      "API/export and procurement integration (where confirmed)",
      "Contracted support with SLA",
    ],
    benefits: [
      "Full enterprise governance",
      "Customizable to organizational policies",
      "Unlimited scale with dedicated support",
      "Procurement-ready with audit trails",
    ],
    suitableFor: "Procurement-led organizations",
  },
};

export function PlanCards({ answer }: { answer: AssistantAnswer }) {
  return (
    <div className="mt-4 space-y-4">
      <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#075B59]">
        Available Plans
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(PLAN_DATA).map(([tier, plan]) => (
          <PlanCard
            key={tier}
            tier={tier as PlanTier}
            plan={plan}
          />
        ))}
      </div>

      <div className="comparison-section mt-6 p-4 rounded-2xl border border-[#DCE9EE] bg-[#F5F8FA]">
        <h4 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#075B59] mb-3">
          Plan Comparison
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-slate-600">
            <thead>
              <tr className="border-b border-[#EAF6FA] bg-[#F5F8FA]">
                <th className="py-2 text-left font-medium text-[10px] uppercase tracking-[0.1em] text-[#075B59]">
                  Feature
                </th>
                <th className="py-2 text-left font-medium text-[10px] uppercase tracking-[0.1em] text-[#075B59]">
                  Essentials
                </th>
                <th className="py-2 text-left font-medium text-[10px] uppercase tracking-[0.1em] text-[#075B59]">
                  Business
                </th>
                <th className="py-2 text-left font-medium text-[10px] uppercase tracking-[0.1em] text-[#075B59]">
                  Enterprise
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#EAF6FA] hover:bg-[#F5F8FA]">
                <td className="py-2 font-medium text-[10px] text-[#102B50]">Pricing</td>
                <td className="py-2">$0 / month</td>
                <td className="py-2">$199 / month</td>
                <td className="py-2">Custom agreement</td>
              </tr>
              <tr className="border-b border-[#EAF6FA] hover:bg-[#F5F8FA]">
                <td className="py-2 font-medium text-[10px] text-[#102B50]">Users</td>
                <td className="py-2">1 user</td>
                <td className="py-2">Unlimited</td>
                <td className="py-2">Custom</td>
              </tr>
              <tr className="border-b border-[#EAF6FA] hover:bg-[#F5F8FA]">
                <td className="py-2 font-medium text-[10px] text-[#102B50]">Platform Fee</td>
                <td className="py-2">5% on eligible fees</td>
                <td className="py-2">3% on eligible fees</td>
                <td className="py-2">Negotiated</td>
              </tr>
              <tr className="border-b border-[#EAF6FA] hover:bg-[#F5F8FA]">
                <td className="py-2 font-medium text-[10px] text-[#102B50]">Key Features</td>
                <td className="py-2">Discovery, proposals, contracts, 5% fee</td>
                <td className="py-2">Shared workspaces, approval chains, reports, 3% fee</td>
                <td className="py-2">Custom roles, SSO, API, dedicated SLA support</td>
              </tr>
              <tr className="border-b border-[#EAF6FA] hover:bg-[#F5F8FA]">
                <td className="py-2 font-medium text-[10px] text-[#102B50]">Suitable For</td>
                <td className="py-2">Individuals & occasional buyers</td>
                <td className="py-2">Teams needing control</td>
                <td className="py-2">Procurement-led organizations</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="action-buttons mt-6 space-y-2">
        {answer.actions && answer.actions.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-2">
            {answer.actions.map((action, index) => {
              if (action.kind === "link") {
                return (
                  <Link
                    key={index}
                    href={action.href}
                    className={
                      action.emphasis === "primary"
                        ? "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-transparent bg-[linear-gradient(135deg,#075B59,#008F91)] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(7,91,89,0.18)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2"
                        : "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-[#D5E4EA] bg-white px-3.5 py-2 text-xs font-semibold text-[#102B50] transition-colors hover:border-[#008F91]/45 hover:bg-[#EAF6FA] hover:text-[#075B59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    }
                    target={/^https?:\/\//i.test(action.href) ? "_blank" : undefined}
                    rel={/^https?:\/\//i.test(action.href) ? "noopener noreferrer" : undefined}
                  >
                    {action.label}
                    <ChevronRightIcon className="h-3.5 w-3.5" />
                  </Link>
                );
              }
              return (
                <button
                  key={index}
                  type="button"
                  disabled={false}
                  onClick={() => action.prompt}
                  className={
                    action.emphasis === "primary"
                      ? "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-transparent bg-[linear-gradient(135deg,#075B59,#008F91)] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(7,91,89,0.18)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2"
                      : "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-[#D5E4EA] bg-white px-3.5 py-2 text-xs font-semibold text-[#102B50] transition-colors hover:border-[#008F91]/45 hover:bg-[#EAF6FA] hover:text-[#075B59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  }
                >
                  {action.label}
                  <ChevronRightIcon className="h-3.5 w-3.5" />
                </button>
              );
            })}
          </div>
        )}
        <div className="flex gap-2">
          <button className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-transparent bg-[linear-gradient(135deg,#075B59,#008F91)] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(7,91,89,0.18)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-2">
            Get Started
          </button>
          <button className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-[#D5E4EA] bg-white px-3.5 py-2 text-xs font-semibold text-[#102B50] transition-colors hover:border-[#008F91]/45 hover:bg-[#EAF6FA] hover:text-[#075B59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
            Contact Sales
          </button>
        </div>
      </div>
    </div>
  );
}