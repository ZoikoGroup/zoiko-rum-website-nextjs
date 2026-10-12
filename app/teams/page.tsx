import {
  TeamHero,
  TeamOverview,
  TeamSourcingWorkspace,
  TeamEvaluationShortlists,
  TeamRolesDecisionClarity,
  TeamStructuredEngagement,
  TeamDeliveryVisibility,
  TeamRecordsRepeatableCapacity,
  TeamProfessionalsFirms,
  TeamResponsibleAI,
  TeamsVsEnterpriseComparison,
  TeamFAQ,
  TeamCTA,
} from "@/components/teams";

export default function TeamsPage() {
  return (
    <main>
      <TeamHero />
      <TeamOverview />
      <TeamSourcingWorkspace />
      <TeamEvaluationShortlists />
      <TeamRolesDecisionClarity />
      <TeamStructuredEngagement />
      <TeamDeliveryVisibility />
      <TeamRecordsRepeatableCapacity />
      <TeamProfessionalsFirms />
      <TeamResponsibleAI />
      <TeamsVsEnterpriseComparison />
      <TeamFAQ />
      <TeamCTA />
    </main>
  );
}
