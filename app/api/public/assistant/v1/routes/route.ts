import {
  CONTENT_VERSION,
  POLICY_VERSION,
} from "@/lib/assistant/config";
import { jsonResponse } from "@/lib/assistant/server";

export const dynamic = "force-static";

const ROUTES = [
  { label: "How Zoikorum works", href: "/how-it-works", group: "platform" },
  { label: "Find professionals", href: "/find-professionals", group: "enterprise" },
  { label: "Become a professional", href: "/become-a-professional", group: "professional" },
  { label: "Verification", href: "/verification", group: "trust" },
  { label: "Contracts and controls", href: "/contracts-and-controls", group: "contracts" },
  { label: "Payment protection", href: "/how-payment-protection-works", group: "payments" },
  { label: "Pricing plans", href: "/pricing-plans", group: "pricing" },
  { label: "Fees and billing", href: "/fees-and-billing", group: "pricing" },
  { label: "Disputes", href: "/disputes", group: "disputes" },
  { label: "Refunds and cancellation", href: "/refund-cancellation", group: "refunds" },
  { label: "Security overview", href: "/security-overview", group: "security" },
  { label: "Security and compliance", href: "/security-compliance", group: "security" },
  { label: "Data protection", href: "/data-protection", group: "privacy" },
  { label: "Privacy center", href: "/privacy-center", group: "privacy" },
  { label: "Payment support", href: "/payment-support", group: "support" },
  { label: "Service status", href: "/service-status", group: "support" },
  { label: "Report a concern", href: "/report-a-concern", group: "support" },
  { label: "Responsible disclosure", href: "/responsible-disclosure", group: "security" },
  { label: "Procurement teams", href: "/procurement-teams", group: "procurement" },
  { label: "Request a demo", href: "/request-demo", group: "enterprise" },
];

export function GET() {
  return jsonResponse(
    {
      routes: ROUTES,
      policyVersion: POLICY_VERSION,
      contentVersion: CONTENT_VERSION,
    },
    { publicCache: true },
  );
}
