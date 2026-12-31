import type { Metadata } from "next";
import {
  ReportingHero,
  ReportingThreeQuestions,
  ReportingCoverageTable,
  ReportingTrustworthyFigure,
  ReportingRolesTable,
  ReportingControlledExport,
  ReportingLoadStates,
  ReportingFAQ,
  ReportingCtaBanner,
} from "@/components/enterprise-reporting-and-exports";

export const metadata: Metadata = {
  title:
    "Enterprise Reporting & Exports — ZoikoRum | Visibility, Access & Controls",
  description:
    "Explore the reporting visibility, controlled data access and export requirements that matter to enterprise procurement teams.",
};

export default function EnterpriseReportingAndExportsPage() {
  return (
    <main className="w-full bg-[#F5F5F2] text-[#14202B]">
      <ReportingHero />
      <ReportingThreeQuestions />
      <ReportingCoverageTable />
      <ReportingTrustworthyFigure />
      <ReportingRolesTable />
      <ReportingControlledExport />
      <ReportingLoadStates />
      <ReportingFAQ />
      <ReportingCtaBanner />
    </main>
  );
}
