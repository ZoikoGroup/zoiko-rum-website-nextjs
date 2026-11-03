import { createHash, randomUUID } from "node:crypto";
import {
  MAX_BODY_BYTES,
  MAX_MESSAGE_CHARS,
  getTopic,
  isAssistantLocale,
  isRegionCode,
} from "./config";
import type {
  AssistantLocale,
  FeedbackReason,
  FeedbackVote,
  MessageResponse,
  RegionCode,
} from "./types";

type MessageCacheEntry = {
  response: MessageResponse;
  expiresAt: number;
};

type RateBucket = {
  count: number;
  resetAt: number;
};

type AssistantGlobal = typeof globalThis & {
  __zkrAssistantMessageCache?: Map<string, MessageCacheEntry>;
  __zkrAssistantRateBuckets?: Map<string, RateBucket>;
};

const assistantGlobal = globalThis as AssistantGlobal;

const SESSION_ID_PATTERN =
  /^pa_[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const CLIENT_MESSAGE_ID_PATTERN = /^[A-Za-z0-9._-]{8,80}$/;
const ANSWER_ID_PATTERN =
  /^ans_[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const FEEDBACK_REASONS = new Set<FeedbackReason>([
  "incorrect",
  "outdated",
  "unclear",
  "missing_source",
  "other",
]);

export class HttpError extends Error {
  status: number;
  code: string;
  retryAfter?: number;

  constructor(status: number, code: string, message: string, retryAfter?: number) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.code = code;
    this.retryAfter = retryAfter;
  }
}

export function getRequestId(request: Request): string {
  const incoming = request.headers.get("x-request-id");
  if (incoming && /^[A-Za-z0-9._-]{8,64}$/.test(incoming)) {
    return incoming;
  }

  return randomUUID();
}

export function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const address =
    forwarded || request.headers.get("x-real-ip")?.trim() || "local";

  return createHash("sha256").update(address).digest("hex").slice(0, 24);
}

function normalizeHost(value: string | null): string | undefined {
  if (!value) return undefined;

  const first = value.split(",")[0]?.trim();
  if (!first) return undefined;

  try {
    const url = new URL(first.includes("://") ? first : `https://${first}`);
    return url.host.toLowerCase();
  } catch {
    return undefined;
  }
}

export function assertSameOrigin(request: Request): void {
  const origin = request.headers.get("origin");
  if (!origin) return;

  let originHost: string;
  try {
    const originUrl = new URL(origin);
    if (originUrl.protocol !== "http:" && originUrl.protocol !== "https:") {
      throw new Error("Unsupported origin protocol");
    }
    originHost = originUrl.host.toLowerCase();
  } catch {
    throw new HttpError(
      403,
      "ORIGIN_NOT_ALLOWED",
      "This request origin is not allowed.",
    );
  }

  const allowedHosts = new Set<string>();

  const requestHost = normalizeHost(request.url);
  if (requestHost) allowedHosts.add(requestHost);

  const host = normalizeHost(request.headers.get("host"));
  if (host) allowedHosts.add(host);

  const forwardedHost = normalizeHost(request.headers.get("x-forwarded-host"));
  if (forwardedHost) allowedHosts.add(forwardedHost);

  const configured = (process.env.ASSISTANT_ALLOWED_ORIGINS ?? "").split(",");
  for (const value of configured) {
    const configuredHost = normalizeHost(value);
    if (configuredHost) allowedHosts.add(configuredHost);
  }

  if (!allowedHosts.has(originHost)) {
    throw new HttpError(
      403,
      "ORIGIN_NOT_ALLOWED",
      "This request origin is not allowed.",
    );
  }
}

export async function readJsonBody(
  request: Request,
): Promise<Record<string, unknown>> {
  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    throw new HttpError(
      413,
      "BODY_TOO_LARGE",
      "The request body is too large.",
    );
  }

  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
    throw new HttpError(
      413,
      "BODY_TOO_LARGE",
      "The request body is too large.",
    );
  }

  if (!raw.trim()) {
    throw new HttpError(400, "INVALID_JSON", "A JSON body is required.");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new HttpError(400, "INVALID_JSON", "The JSON body is invalid.");
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new HttpError(400, "INVALID_JSON", "A JSON object is required.");
  }

  return parsed as Record<string, unknown>;
}

export function isValidSessionId(value: unknown): value is string {
  return typeof value === "string" && SESSION_ID_PATTERN.test(value);
}

export function isValidAnswerId(value: unknown): value is string {
  return typeof value === "string" && ANSWER_ID_PATTERN.test(value);
}

export function createSessionId(): string {
  return `pa_${randomUUID()}`;
}

export type ParsedMessage = {
  sessionId: string;
  clientMessageId: string;
  text: string;
  topicKey?: string;
  locale: AssistantLocale;
  region: RegionCode;
};

export function parseMessageBody(body: Record<string, unknown>): ParsedMessage {
  if (!isValidSessionId(body.sessionId)) {
    throw new HttpError(
      400,
      "INVALID_SESSION",
      "A valid assistant session is required.",
    );
  }

  if (
    typeof body.clientMessageId !== "string" ||
    !CLIENT_MESSAGE_ID_PATTERN.test(body.clientMessageId)
  ) {
    throw new HttpError(
      400,
      "INVALID_MESSAGE_ID",
      "A valid client message identifier is required.",
    );
  }

  if (body.text !== undefined && typeof body.text !== "string") {
    throw new HttpError(400, "INVALID_TEXT", "Message text must be a string.");
  }

  if (body.topicKey !== undefined && typeof body.topicKey !== "string") {
    throw new HttpError(
      400,
      "INVALID_TOPIC",
      "The topic key must be a string.",
    );
  }

  const text = typeof body.text === "string" ? body.text.trim() : "";
  const topicKey =
    typeof body.topicKey === "string" && body.topicKey.trim()
      ? body.topicKey.trim()
      : undefined;

  if (!text && !topicKey) {
    throw new HttpError(
      400,
      "EMPTY_MESSAGE",
      "Ask a question or choose a published topic.",
    );
  }

  if (text.length > MAX_MESSAGE_CHARS) {
    throw new HttpError(
      400,
      "MESSAGE_TOO_LONG",
      `Keep the question under ${MAX_MESSAGE_CHARS} characters.`,
    );
  }

  if (topicKey && !getTopic(topicKey)) {
    throw new HttpError(
      400,
      "UNKNOWN_TOPIC",
      "That topic is not published in this assistant.",
    );
  }

  return {
    sessionId: body.sessionId,
    clientMessageId: body.clientMessageId,
    text,
    topicKey,
    locale: isAssistantLocale(body.locale) ? body.locale : "en-US",
    region: isRegionCode(body.region) ? body.region : "GLOBAL",
  };
}

export type ParsedFeedback = {
  sessionId: string;
  answerId: string;
  vote: FeedbackVote;
  reason?: FeedbackReason;
};

export function parseFeedbackBody(
  body: Record<string, unknown>,
): ParsedFeedback {
  if (!isValidSessionId(body.sessionId)) {
    throw new HttpError(
      400,
      "INVALID_SESSION",
      "A valid assistant session is required.",
    );
  }

  if (!isValidAnswerId(body.answerId)) {
    throw new HttpError(
      400,
      "INVALID_ANSWER_ID",
      "A valid answer identifier is required.",
    );
  }

  if (body.vote !== "helpful" && body.vote !== "not_helpful") {
    throw new HttpError(400, "INVALID_VOTE", "Choose a feedback option.");
  }

  let reason: FeedbackReason | undefined;
  if (body.reason !== undefined) {
    if (
      typeof body.reason !== "string" ||
      !FEEDBACK_REASONS.has(body.reason as FeedbackReason)
    ) {
      throw new HttpError(
        400,
        "INVALID_FEEDBACK_REASON",
        "Choose a published feedback reason.",
      );
    }
    reason = body.reason as FeedbackReason;
  }

  return {
    sessionId: body.sessionId,
    answerId: body.answerId,
    vote: body.vote,
    reason,
  };
}

function getMessageCache(): Map<string, MessageCacheEntry> {
  assistantGlobal.__zkrAssistantMessageCache ??= new Map();
  return assistantGlobal.__zkrAssistantMessageCache;
}

function getRateBuckets(): Map<string, RateBucket> {
  assistantGlobal.__zkrAssistantRateBuckets ??= new Map();
  return assistantGlobal.__zkrAssistantRateBuckets;
}

export function messageCacheKey(
  sessionId: string,
  clientMessageId: string,
): string {
  return `${sessionId}:${clientMessageId}`;
}

export function getCachedMessage(key: string): MessageResponse | undefined {
  const cache = getMessageCache();
  const entry = cache.get(key);
  if (!entry) return undefined;

  if (entry.expiresAt <= Date.now()) {
    cache.delete(key);
    return undefined;
  }

  return entry.response;
}

export function setCachedMessage(
  key: string,
  response: MessageResponse,
): void {
  const cache = getMessageCache();
  cache.set(key, {
    response,
    expiresAt: Date.now() + 5 * 60 * 1000,
  });

  if (cache.size > 2_000) {
    const now = Date.now();
    for (const [cacheKey, entry] of cache) {
      if (entry.expiresAt <= now) cache.delete(cacheKey);
    }
  }
}

export function clearSessionMessages(sessionId: string): void {
  const cache = getMessageCache();
  const prefix = `${sessionId}:`;
  for (const key of cache.keys()) {
    if (key.startsWith(prefix)) cache.delete(key);
  }
}

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): void {
  const now = Date.now();
  const buckets = getRateBuckets();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
  } else {
    bucket.count += 1;
    if (bucket.count > limit) {
      const retryAfter = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
      throw new HttpError(
        429,
        "RATE_LIMITED",
        "Too many requests. Try again shortly.",
        retryAfter,
      );
    }
  }

  if (buckets.size > 5_000) {
    for (const [bucketKey, value] of buckets) {
      if (value.resetAt <= now) buckets.delete(bucketKey);
    }
  }
}

export function feedbackId(input: ParsedFeedback): string {
  const digest = createHash("sha256")
    .update(`${input.sessionId}:${input.answerId}:${input.vote}`)
    .digest("hex")
    .slice(0, 24);
  return `fb_${digest}`;
}

export function jsonResponse<T>(
  data: T,
  options?: {
    status?: number;
    requestId?: string;
    publicCache?: boolean;
    retryAfter?: number;
  },
): Response {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
  });

  if (options?.publicCache) {
    headers.set(
      "Cache-Control",
      "public, max-age=300, s-maxage=300, stale-while-revalidate=600",
    );
  } else {
    headers.set("Cache-Control", "no-store, max-age=0");
  }

  if (options?.requestId) {
    headers.set("X-Request-ID", options.requestId);
  }

  if (options?.retryAfter) {
    headers.set("Retry-After", String(options.retryAfter));
  }

  return Response.json(data, {
    status: options?.status ?? 200,
    headers,
  });
}

export function handleRouteError(error: unknown, requestId: string): Response {
  if (error instanceof HttpError) {
    return jsonResponse(
      {
        error: { code: error.code, message: error.message },
        requestId,
      },
      {
        status: error.status,
        requestId,
        retryAfter: error.retryAfter,
      },
    );
  }

  console.error("assistant_route_error", {
    requestId,
    name: error instanceof Error ? error.name : "unknown",
  });

  return jsonResponse(
    {
      error: {
        code: "INTERNAL_ERROR",
        message:
          "The assistant is temporarily unavailable. Please use the published pages or try again.",
      },
      requestId,
    },
    { status: 500, requestId },
  );
}
