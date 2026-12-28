import {
  CONTENT_VERSION,
  MAX_MESSAGE_CHARS,
  POLICY_VERSION,
  isAssistantLocale,
  isRegionCode,
} from "@/lib/assistant/config";
import {
  assertSameOrigin,
  createSessionId,
  getClientKey,
  getRequestId,
  handleRouteError,
  jsonResponse,
  rateLimit,
  readJsonBody,
} from "@/lib/assistant/server";
import { ensureAssistantSession, runDbTask } from "@/lib/assistant/db";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const requestId = getRequestId(request);

  try {
    assertSameOrigin(request);
    rateLimit(`sessions:${getClientKey(request)}`, 20, 60_000);

    const body = await readJsonBody(request);
    const locale = isAssistantLocale(body.locale) ? body.locale : "en-US";
    const region = isRegionCode(body.region) ? body.region : "GLOBAL";
    const sessionId = createSessionId();

    runDbTask("create_session", () => {
      ensureAssistantSession({ sessionId, locale, region });
    });

    return jsonResponse(
      {
        requestId,
        sessionId,
        locale,
        region,
        expiresInSeconds: 1_800,
        limits: {
          maxMessageChars: MAX_MESSAGE_CHARS,
          maxMessagesPerMinute: 30,
        },
        policyVersion: POLICY_VERSION,
        contentVersion: CONTENT_VERSION,
        timestamp: new Date().toISOString(),
      },
      { status: 201, requestId },
    );
  } catch (error) {
    return handleRouteError(error, requestId);
  }
}
