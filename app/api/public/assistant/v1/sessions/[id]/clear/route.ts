import {
  assertSameOrigin,
  clearSessionMessages,
  getClientKey,
  getRequestId,
  handleRouteError,
  isValidSessionId,
  jsonResponse,
  rateLimit,
} from "@/lib/assistant/server";
import { clearAssistantSession, runDbTask } from "@/lib/assistant/db";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export async function POST(request: Request, context: RouteContext) {
  const requestId = getRequestId(request);

  try {
    assertSameOrigin(request);
    rateLimit(`clear:${getClientKey(request)}`, 10, 60_000);

    const { id } = await context.params;
    if (!isValidSessionId(id)) {
      return jsonResponse(
        {
          error: {
            code: "INVALID_SESSION",
            message: "A valid assistant session is required.",
          },
          requestId,
        },
        { status: 400, requestId },
      );
    }

    clearSessionMessages(id);
    runDbTask("clear_session", () => {
      clearAssistantSession(id);
    });

    return jsonResponse(
      {
        requestId,
        cleared: true,
        sessionId: id,
        timestamp: new Date().toISOString(),
      },
      { requestId },
    );
  } catch (error) {
    return handleRouteError(error, requestId);
  }
}
