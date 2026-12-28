"use client";

import { CheckIcon, FileIcon } from "./icons";
import { type AssistantAnswer } from "@/lib/assistant/types";

type PlanTier = "Essentials" | "Business" | "Enterprise";

type PlanCardProps = {
  tier: PlanTier;
  plan: {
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
  isRecommended?: boolean;
};

const PLAN_COLORS: Record<PlanTier, string> = {
  Essentials: "border-[#EAF6FA] text-[#075B59]",
  Business: "border-[#D5E4EA] text-[#102B50]",
  Enterprise: "border-[#F5F8FA] text-[#008F91]",
};

const PLAN_BG: Record<PlanTier, string> = {
  Essentials: "bg-white",
  Business: "bg-white",
  Enterprise: "bg-white",
};

function getPriceDisplay(plan: { monthlyPrice?: string; annualPrice?: string }): string {
  const parts: string[] = [];

  if (plan.monthlyPrice) {
    parts.push(
      `$${plan.monthlyPrice} / month`,
    );
  }

  if (plan.annualPrice) {
    parts.push(
      `$${plan.annualPrice} / year`,
    );
  }

  return parts.join(" · ");
}

export function PlanCard({ tier, plan, isRecommended }: PlanCardProps) {
  const colorClass = PLAN_COLORS[tier];
  const bgClass = PLAN_BG[tier];
  const priceDisplay = getPriceDisplay({
    monthlyPrice: plan.monthlyPrice,
    annualPrice: plan.annualPrice,
  });

  // Determine which features are "highlighted" (important/most relevant)
  // In a real implementation, this could be derived from the data.
  // For now, just render all features with checkmarks.
  const featuredFeatures = plan.features.slice(0, 5);

  return (
    <div
      key={tier}
      className={
        `rounded-2xl border ${colorClass} bg-${bgClass} overflow-hidden transition-all hover:shadow-lg hover:shadow-[0_4px_12px_rgba(7,91,89,0.15)] ${
          isRecommended
            ? "ring-2 ring-[#075B59]/20 ring-offset-white"
            : ""
        }`
      }
    >
      <div className="p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
          <div>
            <h4 className="font-semibold text-[10px] font-bold uppercase tracking-[0.1em] text-[#075B59] mb-1">
              {plan.name}
            </h4>
            <p className="text-sm text-slate-600">
              {priceDisplay}
            </p>
          </div>
          {isRecommended && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-xl bg-[#075B59]/10 text-[#075B59] text-xs font-medium">
              Popular
            </span>
          )}
        </div>

        <ul className="space-y-1.5 text-sm text-slate-600">
          {plan.features.map((feature, index) => (
            <li key={feature}>
              <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#008F91]" />
              <span className="min-w-0 break-words">{feature}</span>
            </li>
          ))}

          {plan.limits && plan.limits.storage && (
            <li>
              <FileIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#008F91]" />
              <span className="min-w-0 break-words">
                {plan.limits.storage}
              </span>
            </li>
          )}

          {plan.limits && plan.limits.projects && (
            <li>
              <FileIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#008F91]" />
              <span className="min-w-0 break-words">
                {plan.limits.projects}
              </span>
            </li>
          )}

          {plan.limits && plan.limits.other && (
            <li>
              <FileIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#008F91]" />
              <span className="min-w-0 break-words">
                {plan.limits.other}
              </span>
            </li>
          )}
        </ul>

        <div className="mt-3 pt-3 border-t border-[#F5F8FA]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#075B59] mb-1">
            Benefits
          </p>
          <ul className="space-y-1 text-sm text-slate-600">
            {plan.benefits.map((benefit, index) => (
              <li key={benefit}>
                <CheckIcon className="mt-0.5 h-3 w-3 shrink-0 text-[#008F91]" />
                <span className="min-w-0 break-words">{benefit}</span>
              </li>
            ))}
          </ul>
          <p className="text-[10px] text-slate-500 mt-2">
            Suitable for: {plan.suitableFor}
          </p>
        </div>
      </div>
    </div>
  );
}