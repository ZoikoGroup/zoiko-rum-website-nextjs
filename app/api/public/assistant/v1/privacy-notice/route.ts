import {
  ASSISTANT_LINKS,
  CONTENT_VERSION,
  POLICY_VERSION,
} from "@/lib/assistant/config";
import { jsonResponse } from "@/lib/assistant/server";

export const dynamic = "force-static";

export function GET() {
  return jsonResponse(
    {
      title: "Zoikorum public assistant privacy notice",
      summary:
        "The assistant keeps the visible conversation in this browser tab and a short-lived server answer cache for retry protection. It does not access accounts, contracts, payments, verification records, or support cases.",
      scope: "Published public information only.",
      retention:
        "The server answer cache expires after five minutes. Clearing the conversation removes the client view and asks the service to clear matching cached answers.",
      sensitiveInformation:
        "Do not enter passwords, one-time codes, payment-card numbers, government IDs, bank details, API keys, or private records.",
      privacyRoute: ASSISTANT_LINKS.privacy,
      dataProtectionRoute: ASSISTANT_LINKS.dataProtection,
      policyVersion: POLICY_VERSION,
      contentVersion: CONTENT_VERSION,
    },
    { publicCache: true },
  );
}
