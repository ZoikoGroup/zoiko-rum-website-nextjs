import {
  Membership,
  MembershipOptions,
  CompareApprovedOptions,
  MembershipVsConcepts,
  CurrentMembershipSignedIn,
  ChangeDowngradeCancellation,
  BillingRenewalGlobalContext,
  MembershipFaq,
  MembershipNextStepCallout,
} from "@/components/professional-membership";

export default function ProfessionalMembershipPage() {
  return (
    <main>
      <Membership />
      <MembershipOptions />
      <CompareApprovedOptions />
      <MembershipVsConcepts />
      <CurrentMembershipSignedIn />
      <ChangeDowngradeCancellation />
      <BillingRenewalGlobalContext />
      <MembershipFaq />
      <MembershipNextStepCallout />
    </main>
  );
}
