import {
  CONTENT_VERSION,
  POLICY_VERSION,
  TOPICS,
} from "@/lib/assistant/config";
import { jsonResponse } from "@/lib/assistant/server";

export const dynamic = "force-static";

export function GET() {
  return jsonResponse(
    {
      topics: TOPICS,
      policyVersion: POLICY_VERSION,
      contentVersion: CONTENT_VERSION,
    },
    { publicCache: true },
  );
}
