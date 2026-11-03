import {
  CONTENT_VERSION,
  POLICY_VERSION,
  REGIONS,
  SUPPORTED_LOCALES,
} from "@/lib/assistant/config";
import { jsonResponse } from "@/lib/assistant/server";

export const dynamic = "force-static";

export function GET() {
  return jsonResponse(
    {
      defaultLocale: "en-US",
      supportedLocales: SUPPORTED_LOCALES,
      regions: REGIONS,
      regionDisclaimer:
        "Region selection tailors public guidance only. It does not confirm eligibility, availability, fees, or local requirements.",
      policyVersion: POLICY_VERSION,
      contentVersion: CONTENT_VERSION,
    },
    { publicCache: true },
  );
}
