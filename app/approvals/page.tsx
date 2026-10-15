import {
  ApprovalWorkflows,
  ApprovalPillars,
  ApprovalChainStates,
  WhyApprovalsFail,
  WhereApprovalWorkflowsApplies,
  ApprovalPlan,
  HowApprovalWorks,
  DecisionPacketWorkspace,
  MultiLevelRoutingModels,
  ApproveExactVersion,
  MilestonesAcceptanceAndPayment,
  DelegationAndEscalation,
  EnterpriseOperatingModel,
  RequesterApproverProfessional,
  ResponsibleAI,
  ApprovalWorkflowsFAQ,
  GetStartedCTA,
} from "@/components/approvals";

export default function ApprovalsPage() {
  return (
    <main>
      <ApprovalWorkflows />
      <ApprovalPillars />
      <ApprovalChainStates />
      <WhyApprovalsFail />
      <WhereApprovalWorkflowsApplies />
      <ApprovalPlan />
      <HowApprovalWorks />
      <DecisionPacketWorkspace />
      <MultiLevelRoutingModels />
      <ApproveExactVersion />
      <MilestonesAcceptanceAndPayment />
      <DelegationAndEscalation />
      <EnterpriseOperatingModel />
      <RequesterApproverProfessional />
      <ResponsibleAI />
      <ApprovalWorkflowsFAQ />
      <GetStartedCTA />
    </main>
  );
}
