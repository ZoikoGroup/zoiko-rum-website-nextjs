import {
  ConsultingHero,
  TechNav,
  ConsServiceAreas,
  ConsSearchCompare,
  ConsCredScope,
  ConsPostReq,
  ConsWorkflow,
  ConsSpecialistWork,
  ConsReviewsOffer,
  ConsFaq,
  ConsNextStep,
} from "@/components/consulting";

export default function ConsultingPage() {
  return (
    <main>
      <ConsultingHero />
      <TechNav />
      <ConsServiceAreas />
      <ConsSearchCompare />
      <ConsCredScope />
      <ConsPostReq />
      <ConsWorkflow />
      <ConsSpecialistWork />
      <ConsReviewsOffer />
      <ConsFaq />
      <ConsNextStep />
    </main>
  );
}
