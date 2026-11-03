import { randomUUID } from "node:crypto";
import {
  CONTENT_VERSION,
  POLICY_VERSION,
} from "@/lib/assistant/config";
import { respondToMessage } from "@/lib/assistant/engine";
import {
  assertSameOrigin,
  getCachedMessage,
  getClientKey,
  getRequestId,
  handleRouteError,
  jsonResponse,
  messageCacheKey,
  parseMessageBody,
  rateLimit,
  readJsonBody,
  setCachedMessage,
} from "@/lib/assistant/server";
import type { MessageResponse } from "@/lib/assistant/types";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const requestId = getRequestId(request);

  try {
    assertSameOrigin(request);
    rateLimit(`messages:${getClientKey(request)}`, 30, 60_000);

    const body = await readJsonBody(request);
    const parsed = parseMessageBody(body);
    const cacheKey = messageCacheKey(
      parsed.sessionId,
      parsed.clientMessageId,
    );
    const cached = getCachedMessage(cacheKey);

    if (cached) {
      const response: MessageResponse = {
        ...cached,
        requestId,
        traceId: randomUUID(),
        timestamp: new Date().toISOString(),
      };

      return jsonResponse(response, { requestId });
    }

    const turn = respondToMessage({
      text: parsed.text,
      topicKey: parsed.topicKey,
      region: parsed.region,
    });

    const response: MessageResponse = {
      requestId,
      traceId: randomUUID(),
      sessionId: parsed.sessionId,
      locale: parsed.locale,
      region: parsed.region,
      normalizedIntent: turn.normalizedIntent,
      answerState: turn.answerState,
      answer: turn.answer,
      sourceRefs: turn.answer.sources,
      safeActions: turn.answer.actions,
      policyVersion: POLICY_VERSION,
      contentVersion: CONTENT_VERSION,
      timestamp: new Date().toISOString(),
    };

    setCachedMessage(cacheKey, response);

    return jsonResponse(response, { requestId });
  } catch (error) {
    return handleRouteError(error, requestId);
  }
}
