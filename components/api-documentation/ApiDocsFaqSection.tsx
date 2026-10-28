import FaqSection from "@/components/developers/FaqSection";

const FAQ = [
  {
    q: "What is API Documentation?",
    a: "The canonical home for ZoikoRum API contracts approved for publication — resources, operations, schemas, errors and examples, each tied to its version and lifecycle.",
  },
  {
    q: "Where do I find endpoints and schemas?",
    a: "In the library above. Each operation page shows its method and path, and Schemas & models holds shared definitions — but only where the API Contract Registry publishes them.",
  },
  {
    q: "How do I authenticate?",
    a: "Each operation links to the canonical authentication docs once the approved source establishes them. This page doesn’t state methods or credentials.",
  },
  {
    q: "How do webhooks work?",
    a: "Event contracts and delivery semantics live in Webhooks. API Documentation links there rather than duplicating it.",
  },
  {
    q: "How do I integrate ZoikoRum with another system?",
    a: "Use Integration Guides for source-approved patterns and prerequisites. Support for a specific system is listed only when a source establishes it.",
  },
  {
    q: "Is the API down?",
    a: "Check API Status for live operational state. Documentation never shows health, uptime or incidents.",
  },
  {
    q: "Does public documentation mean my organization has access?",
    a: "No. Documented doesn’t mean available, entitled or configured. Organization access is arranged through Enterprise.",
  },
  {
    q: "Can AI generate an endpoint or code example for me?",
    a: "Endpoints and examples here come only from approved technical sources. AI-generated endpoints or code aren’t authoritative — always check them against the published contract.",
  },
  {
    q: "Where do I report a documentation issue or vulnerability?",
    a: "Report documentation problems through the Help Center. Report security vulnerabilities through Responsible Disclosure, without exploit details in general forms.",
  },
] as const;

export default function ApiDocsFaqSection() {
  return (
    <FaqSection
      idPrefix="api"
      title="API Documentation,"
      accent="answered."
      items={FAQ}
      link={{ label: "Developer Overview", href: "/developers" }}
    />
  );
}
