import type { Metadata } from "next";
import {
  SsoHero,
  SsoThreeQuestions,
  SsoThreeConnections,
  SsoFirstCheckLayers,
  SsoLifecycle,
  SsoConfirmChecklist,
  SsoFailureModes,
  SsoContactGuidelines,
  SsoFAQ,
  SsoCtaBanner,
} from "@/components/enterprise-sso-and-integrations";

export const metadata: Metadata = {
  title:
    "Enterprise SSO & Integrations — ZoikoRum | Identity, Lifecycle & System Connections",
  description:
    "Explore how enterprise sign-in and system connections can fit your organization’s identity, security and procurement workflows.",
};

export default function EnterpriseSsoAndIntegrationsPage() {
  return (
    <main className="w-full bg-[#F5F5F2] text-[#14202B]">
      <SsoHero />
      <SsoThreeQuestions />
      <SsoThreeConnections />
      <SsoFirstCheckLayers />
      <SsoLifecycle />
      <SsoConfirmChecklist />
      <SsoFailureModes />
      <SsoContactGuidelines />
      <SsoFAQ />
      <SsoCtaBanner />
    </main>
  );
}
