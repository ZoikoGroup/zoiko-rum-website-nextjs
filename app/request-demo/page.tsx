import type { Metadata } from "next";
import {
  geist,
  geistMono,
  RequestDemoHero,
  RequestDemoNav,
  RequestDemoRoles,
  RequestDemoLifecycle,
  RequestDemoControls,
  RequestDemoRouting,
  RequestDemoPrivacy,
  RequestDemoFaq,
  RequestDemoCta,
} from "@/components/request-demo";

export const metadata: Metadata = {
  title: "Request a Demo — Enterprise | ZoikoRum",
  description:
    "Explore how ZoikoRum can connect professional discovery with verification, policy controls, approvals, contracts, payment-state visibility and evidence.",
};

export default function RequestDemoPage() {
  return (
    <div
      className={`${geist.variable} ${geistMono.variable} flex flex-col gap-16 bg-[#f6f4ef] pb-16 font-[family-name:var(--font-geist)] text-[#141a21] lg:gap-20 lg:pb-32`}
    >
      <RequestDemoHero />
      <RequestDemoNav />
      <RequestDemoRoles />
      <RequestDemoLifecycle />
      <RequestDemoControls />
      <RequestDemoRouting />
      <RequestDemoPrivacy />
      <RequestDemoFaq />
      <RequestDemoCta />
    </div>
  );
}
