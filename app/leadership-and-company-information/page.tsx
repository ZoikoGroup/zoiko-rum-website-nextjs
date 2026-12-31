import type { Metadata } from "next";
import {
  LeadershipHero,
  LeadershipFoundations,
  LeadershipRolesSplit,
  LeadershipContactRoutes,
  LeadershipFAQ,
  LeadershipCtaBanner,
} from "@/components/leadership-and-company-information";

export const metadata: Metadata = {
  title:
    "Leadership & Company Information — ZoikoRum | Zoiko Tech Inc. & Zoiko Group",
  description:
    "Learn about the company behind ZoikoRum’s professional-services marketplace, company principles, and how to find the right contact.",
};

export default function LeadershipAndCompanyInformationPage() {
  return (
    <main className="w-full bg-[#F5F5F2] text-[#14202B]">
      <LeadershipHero />
      <LeadershipFoundations />
      <LeadershipRolesSplit />
      <LeadershipContactRoutes />
      <LeadershipFAQ />
      <LeadershipCtaBanner />
    </main>
  );
}
