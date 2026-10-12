import {
  EnterpriseHero,
  EnterpriseGovernance,
  EnterpriseSourcingLifecycle,
  EnterprisePolicyProfiles,
  EnterpriseApprovalAuthority,
  EnterpriseContracts,
  EnterprisePaymentState,
  EnterprisePortfolioWorkspace,
  EnterpriseExceptions,
  EnterpriseEvidenceAndReporting,
  EnterpriseCrossBorderSecurity,
  EnterpriseDemoForm,
  EnterpriseFAQ,
} from "@/components/enterprises";

export default function EnterprisesPage() {
  return (
    <main>
      <EnterpriseHero />
      <EnterpriseGovernance />
      <EnterpriseSourcingLifecycle />
      <EnterprisePolicyProfiles />
      <EnterpriseApprovalAuthority />
      <EnterpriseContracts />
      <EnterprisePaymentState />
      <EnterprisePortfolioWorkspace />
      <EnterpriseExceptions />
      <EnterpriseEvidenceAndReporting />
      <EnterpriseCrossBorderSecurity />
      <EnterpriseDemoForm />
      <EnterpriseFAQ />
    </main>
  );
}
