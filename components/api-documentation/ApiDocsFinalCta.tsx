import SourceCta from "@/components/developers/SourceCta";
import { API_IMG } from "./shared";

export default function ApiDocsFinalCta() {
  return (
    <SourceCta
      eyebrow="API Documentation"
      heading={
        <>
          Build only from current,
          <br />
          <span className="text-[#9ED6CF]">
            source-controlled
            <br />
            documentation.
          </span>
        </>
      }
      routes={[
        { tag: "Contracts", label: "Browse API Documentation", href: "#browse" },
        { tag: "Patterns", label: "Explore Integration Guides", href: "/developers/guides" },
        { tag: "Health", label: "Check API Status", href: "/developers/status" },
      ]}
      boundary="ZoikoRum API Documentation presents API contract details approved for publication. It does not create endpoints, authentication, access or availability. Exact endpoint syntax, authentication, schemas, versions, errors, limits and examples appear only when current technical sources establish them. Organization entitlement, business authority and live service health remain separate, source-owned decisions."
      image={{
        src: `${API_IMG}/final-cta-building.webp`,
        alt: "A modern timber-clad house at dusk beneath a large tree",
      }}
    />
  );
}
