import { IMG } from "./shared";
import SourceCta from "./SourceCta";

export default function DevelopersFinalCta() {
  return (
    <SourceCta
      eyebrow="Developers"
      heading={
        <>
          Build from <span className="text-[#9ED6CF]">the</span>
          <br />
          <span className="text-[#9ED6CF]">source of truth.</span>
        </>
      }
      routes={[
        { tag: "Contracts", label: "Explore API Documentation", href: "/api-documentation" },
        { tag: "Patterns", label: "Browse Integration Guides", href: "/developers/guides" },
        { tag: "Health", label: "Check API Status", href: "/developers/status" },
      ]}
      boundary="Authentication methods, endpoints, schemas, events, limits, environments and organization-specific access are shown only when authoritative sources establish them. Technical access does not replace contract, approval, payment, verification or dispute authority."
      image={{
        src: `${IMG}/final-cta-building.webp`,
        alt: "A modern timber-clad house at dusk beneath a large tree",
      }}
    />
  );
}
