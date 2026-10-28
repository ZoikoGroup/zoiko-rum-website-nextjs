import FaqSection from "./FaqSection";

const FAQ = [
  {
    q: "What is the Developer Overview?",
    a: "A routing page for technical teams. It explains how ZoikoRum’s developer sources fit together and sends you to the one that owns each answer — it doesn’t define API behavior itself.",
  },
  {
    q: "Where are the API docs?",
    a: "In API Documentation. That is the only place endpoints, schemas, authentication, limits and versions are published.",
  },
  {
    q: "Does ZoikoRum support webhooks?",
    a: "Event-driven integration is documented in Webhooks, where available. Event types, delivery and signature details come only from that source.",
  },
  {
    q: "How do I integrate with ZoikoRum?",
    a: "Follow the seven-step sequence above, then use Integration Guides for source-approved patterns and prerequisites.",
  },
  {
    q: "Is the API currently operational?",
    a: "Check API Status. This page never shows live health, uptime or incident state.",
  },
  {
    q: "What authentication does ZoikoRum use?",
    a: "Authentication methods are named in API Documentation once the authoritative source establishes them. This overview doesn’t state them.",
  },
  {
    q: "Can API access approve contracts or release payments?",
    a: "No. Technical access is not business authority. Approvals, payment releases, verification and dispute outcomes stay with their governed workflows.",
  },
  {
    q: "Can our enterprise integrate?",
    a: "Enterprise integration depends on approved access and agreements. Start with Enterprise to scope environments, access and support.",
  },
  {
    q: "Where do I report a security issue?",
    a: "Use Responsible Disclosure. Please don’t include exploit details in general support or feedback forms.",
  },
] as const;

export default function DevelopersFaqSection() {
  return (
    <FaqSection
      idPrefix="dev"
      title="Developers,"
      accent="answered."
      items={FAQ}
      link={{ label: "Developer destinations", href: "#destinations" }}
    />
  );
}
