import {
  WebhooksHeroSection,
  WebhookEventCatalogSection,
  WebhookEventDetailSection,
  WebhookGettingStartedSection,
  WebhookTroubleshootingSection,
  EndpointInspectorSection,
  WebhookAuthoritySection,
  WebhookStatesSection,
  WebhookCrossLinksSection,
  WebhooksFaqSection,
  WebhookClosingBoundary,
} from "@/components/webhooks";

export default function WebhooksPage() {
  return (
    <main>
      <WebhooksHeroSection />
      <WebhookEventCatalogSection />
      <WebhookEventDetailSection />
      <WebhookGettingStartedSection />
      <WebhookTroubleshootingSection />
      <EndpointInspectorSection />
      <WebhookAuthoritySection />
      <WebhookStatesSection />
      <WebhookCrossLinksSection />
      <WebhooksFaqSection />
      <WebhookClosingBoundary />
    </main>
  );
}
