import {
  SecurityOverviewHero,
  SecurityPostureAtAGlance,
  IdentityAndAccess,
  AuthorizationAndDataSafeguards,
  ControlFamiliesOnlyEvidenced,
  AdministrativeTraceability,
  MonitoringIncidentServiceHealth,
  ResponsibleDisclosureAndSpecialists,
  SecurityFaq,
  SecurityNextStepCallout,
} from "@/components/security-overview";

export default function SecurityOverviewPage() {
  return (
    <main>
      <SecurityOverviewHero />
      <SecurityPostureAtAGlance />
      <IdentityAndAccess />
      <AuthorizationAndDataSafeguards />
      <ControlFamiliesOnlyEvidenced />
      <AdministrativeTraceability />
      <MonitoringIncidentServiceHealth />
      <ResponsibleDisclosureAndSpecialists />
      <SecurityFaq />
      <SecurityNextStepCallout />
    </main>
  );
}
