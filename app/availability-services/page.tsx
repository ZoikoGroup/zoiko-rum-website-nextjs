import {
  AvailabilityAndServices,
  AvailabilityOnThisPageNav,
  AvailabilityHowItWorks,
  SignedInWorkspaceDemo,
  AvailabilityAsBuyersReadIt,
  GeographyWorkModeJurisdiction,
  CommercialDisplayPricing,
  FreshnessAndDiagnostics,
  FirmsAndIndividualDeclarations,
  AvailabilityFaq,
  AvailabilityNextStepCallout,
} from "@/components/availability-services";

export default function AvailabilityServicesPage() {
  return (
    <main>
      <AvailabilityAndServices />
      <AvailabilityOnThisPageNav />
      <AvailabilityHowItWorks />
      <SignedInWorkspaceDemo />
      <AvailabilityAsBuyersReadIt />
      <GeographyWorkModeJurisdiction />
      <CommercialDisplayPricing />
      <FreshnessAndDiagnostics />
      <FirmsAndIndividualDeclarations />
      <AvailabilityFaq />
      <AvailabilityNextStepCallout />
    </main>
  );
}
