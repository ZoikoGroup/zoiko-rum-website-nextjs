import {
  CONTENT_VERSION,
  FALLBACK_BOOTSTRAP,
  POLICY_VERSION,
} from "@/lib/assistant/config";
import { jsonResponse } from "@/lib/assistant/server";

export const dynamic = "force-static";

export function GET() {
  return jsonResponse(
    {
      capabilities: FALLBACK_BOOTSTRAP.capabilities,
      policyVersion: POLICY_VERSION,
      contentVersion: CONTENT_VERSION,
    },
    { publicCache: true },
  );
}
