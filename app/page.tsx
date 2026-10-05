import {
  HeroSection,
  CategoriesSection,
  FeaturedProfessionalsSection,
  HowItWorksSection,
  EnterpriseGovernanceSection,
  ForProfessionalsSection,
  ResponsibleAiSection,
  GlobalPresenceSection,
  EngagementOutputsSection,
  ResourcesSection,
  FinalCtaSection,
} from "@/components/home";
import { AnimatedSection } from "@/components/shared";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900 selection:bg-[#10D096]/20 selection:text-gray-950 font-['Schibsted_Grotesk']">
      {/* 1. Hero Section with Top dark gradient & Governed Search Bar */}
      <HeroSection />

      {/* 2. Explore Professional Services Categories */}
      <AnimatedSection as="div">
        <CategoriesSection />
      </AnimatedSection>

      {/* 3. Featured Professionals and Firms */}
      <AnimatedSection as="div">
        <FeaturedProfessionalsSection />
      </AnimatedSection>

      {/* 4. How Zoikorum Works (6-Stage Governed Flow) */}
      <AnimatedSection as="div">
        <HowItWorksSection />
      </AnimatedSection>

      {/* 5. Enterprise Governance (Marketplace Speed. Enterprise Control.) */}
      <AnimatedSection as="div">
        <EnterpriseGovernanceSection />
      </AnimatedSection>

      {/* 6. For Professionals and Firms (Reputation on Evidence) */}
      <AnimatedSection as="div">
        <ForProfessionalsSection />
      </AnimatedSection>

      {/* 7. Smart Matching & Responsible AI */}
      <AnimatedSection as="div">
        <ResponsibleAiSection />
      </AnimatedSection>

      {/* 8. Global Professional Services (Connected Globe) */}
      <AnimatedSection as="div">
        <GlobalPresenceSection />
      </AnimatedSection>

      {/* 9. Engagement Outputs (Dossier Framework) */}
      <AnimatedSection as="div">
        <EngagementOutputsSection />
      </AnimatedSection>

      {/* 10. Knowledge & Resources */}
      <AnimatedSection as="div">
        <ResourcesSection />
      </AnimatedSection>

      {/* 11. Final Dual/Triple CTA */}
      <AnimatedSection as="div">
        <FinalCtaSection />
      </AnimatedSection>
    </div>
  );
}
