import {
  CONTENT_VERSION,
  POLICY_VERSION,
} from "@/lib/assistant/config";
import {
  HttpError,
  getRequestId,
  handleRouteError,
  jsonResponse,
} from "@/lib/assistant/server";
import { getSource } from "@/lib/assistant/sources";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export async function GET(request: Request, context: RouteContext) {
  const requestId = getRequestId(request);

  try {
    const { id } = await context.params;
    if (!/^SRC-[A-Z0-9-]{1,80}$/.test(id)) {
      throw new HttpError(404, "SOURCE_NOT_FOUND", "Source not found.");
    }

    const source = getSource(id);
    if (!source) {
      throw new HttpError(404, "SOURCE_NOT_FOUND", "Source not found.");
    }

    return jsonResponse(
      {
        source,
        policyVersion: POLICY_VERSION,
        contentVersion: CONTENT_VERSION,
      },
      { requestId, publicCache: true },
    );
  } catch (error) {
    return handleRouteError(error, requestId);
  }
}
