import { getBootstrapPayload } from "@/lib/assistant/config";
import { jsonResponse } from "@/lib/assistant/server";

export const dynamic = "force-static";

export function GET() {
  return jsonResponse(getBootstrapPayload(), { publicCache: true });
}
