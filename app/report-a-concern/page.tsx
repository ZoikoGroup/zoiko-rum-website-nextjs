import {
  ReportConcern,
  SubNavigationHeader,
  WhatItCoversSection,
  ReportFlowSection,
  AfterYouSubmitSection,
  OtherRoutesSection,
  EnterpriseSection,
  ReportingFaqSection,
  ReportingNextStepBoundary,
} from "@/components/report-a-concern";

export default function ReportAConcernPage() {
  return (
    <main>
      <ReportConcern />
      <SubNavigationHeader />
      <WhatItCoversSection />
      <ReportFlowSection />
      <AfterYouSubmitSection />
      <OtherRoutesSection />
      <EnterpriseSection />
      <ReportingFaqSection />
      <ReportingNextStepBoundary />
    </main>
  );
}
