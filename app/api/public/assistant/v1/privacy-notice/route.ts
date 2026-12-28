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
        "The assistant keeps the visible conversation in this browser tab, a short-lived server answer cache for retry protection, and a local SQLite store for session history, answers, and feedback on the server hosting this site. It does not access accounts, contracts, payments, verification records, or support cases.",
      scope: "Published public information only.",
      retention:
        "The server answer cache expires after five minutes. Local assistant session history and feedback remain in the site's local database until the conversation is cleared or an operator removes them. Clearing the conversation removes the client view, deletes matching local session history and feedback, and asks the service to clear matching cached answers.",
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
