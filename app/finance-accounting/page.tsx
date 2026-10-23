import {
  FinanceAccountingHero,
  FinanceServiceAreas,
  FinanceTrustEvidence,
  VerificationCredentialScope,
  PostRequirement,
  ProposalToRecords,
  PlatformIssueRoutes,
  FinanceAccountingFaq,
  FinanceNextStep,
} from "@/components/finance-accounting";

export default function FinanceAccountingPage() {
  return (
    <main>
      <FinanceAccountingHero />
      <FinanceServiceAreas />
      <FinanceTrustEvidence />
      <VerificationCredentialScope />
      <PostRequirement />
      <ProposalToRecords />
      <PlatformIssueRoutes />
      <FinanceAccountingFaq />
      <FinanceNextStep />
    </main>
  );
}
