import {
  CONTENT_VERSION,
  POLICY_VERSION,
} from "@/lib/assistant/config";
import { saveAssistantFeedback, runDbTask } from "@/lib/assistant/db";
import {
  assertSameOrigin,
  feedbackId,
  getClientKey,
  getRequestId,
  handleRouteError,
  jsonResponse,
  parseFeedbackBody,
  rateLimit,
  readJsonBody,
} from "@/lib/assistant/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const requestId = getRequestId(request);

  try {
    assertSameOrigin(request);
    rateLimit(`feedback:${getClientKey(request)}`, 20, 60_000);

    const body = await readJsonBody(request);
    const parsed = parseFeedbackBody(body);
    const id = feedbackId(parsed);

    runDbTask("save_feedback", () => {
      saveAssistantFeedback({
        feedbackId: id,
        sessionId: parsed.sessionId,
        answerId: parsed.answerId,
        vote: parsed.vote,
        reason: parsed.reason,
      });
    });

    return jsonResponse(
      {
        requestId,
        feedbackId: id,
        status: "accepted",
        policyVersion: POLICY_VERSION,
        contentVersion: CONTENT_VERSION,
        timestamp: new Date().toISOString(),
      },
      { status: 202, requestId },
    );
  } catch (error) {
    return handleRouteError(error, requestId);
  }
}
