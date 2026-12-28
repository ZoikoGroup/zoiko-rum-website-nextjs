import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import type {
  AssistantLocale,
  FeedbackReason,
  FeedbackVote,
  MessageResponse,
  RegionCode,
} from "./types";

type AssistantDbGlobal = typeof globalThis & {
  __zkrAssistantDb?: DatabaseSync;
};

const dbGlobal = globalThis as AssistantDbGlobal;

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS assistant_sessions (
  id TEXT PRIMARY KEY,
  locale TEXT NOT NULL,
  region TEXT NOT NULL,
  created_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS assistant_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL,
  client_message_id TEXT NOT NULL,
  request_id TEXT NOT NULL,
  trace_id TEXT NOT NULL,
  text TEXT NOT NULL,
  topic_key TEXT,
  locale TEXT NOT NULL,
  region TEXT NOT NULL,
  normalized_intent TEXT NOT NULL,
  answer_state TEXT NOT NULL,
  answer_id TEXT NOT NULL,
  answer_json TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE(session_id, client_message_id)
);

CREATE INDEX IF NOT EXISTS idx_assistant_messages_session
  ON assistant_messages (session_id);

CREATE TABLE IF NOT EXISTS assistant_feedback (
  id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL,
  answer_id TEXT NOT NULL,
  vote TEXT NOT NULL,
  reason TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_assistant_feedback_session
  ON assistant_feedback (session_id);
`;

export function getAssistantDbPath(): string {
  const configured = process.env.ASSISTANT_DB_PATH?.trim();
  if (configured) return path.resolve(configured);
  return path.join(process.cwd(), "data", "assistant.sqlite");
}

function openAssistantDb(): DatabaseSync {
  const dbPath = getAssistantDbPath();
  mkdirSync(path.dirname(dbPath), { recursive: true });

  const db = new DatabaseSync(dbPath);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA busy_timeout = 5000;");
  db.exec(SCHEMA_SQL);
  return db;
}

export function getAssistantDb(): DatabaseSync {
  dbGlobal.__zkrAssistantDb ??= openAssistantDb();
  return dbGlobal.__zkrAssistantDb;
}

export function initAssistantDb(): string {
  getAssistantDb();
  return getAssistantDbPath();
}

export function ensureAssistantSession(input: {
  sessionId: string;
  locale: AssistantLocale;
  region: RegionCode;
}): void {
  const now = new Date().toISOString();
  getAssistantDb()
    .prepare(
      `INSERT INTO assistant_sessions
         (id, locale, region, created_at, last_seen_at)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         locale = excluded.locale,
         region = excluded.region,
         last_seen_at = excluded.last_seen_at`,
    )
    .run(input.sessionId, input.locale, input.region, now, now);
}

export function saveAssistantMessage(input: {
  sessionId: string;
  clientMessageId: string;
  text: string;
  topicKey?: string;
  response: MessageResponse;
}): void {
  ensureAssistantSession({
    sessionId: input.sessionId,
    locale: input.response.locale,
    region: input.response.region,
  });

  getAssistantDb()
    .prepare(
      `INSERT INTO assistant_messages
         (session_id, client_message_id, request_id, trace_id, text, topic_key,
          locale, region, normalized_intent, answer_state, answer_id,
          answer_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(session_id, client_message_id) DO UPDATE SET
         request_id = excluded.request_id,
         trace_id = excluded.trace_id,
         text = excluded.text,
         topic_key = excluded.topic_key,
         locale = excluded.locale,
         region = excluded.region,
         normalized_intent = excluded.normalized_intent,
         answer_state = excluded.answer_state,
         answer_id = excluded.answer_id,
         answer_json = excluded.answer_json,
         created_at = excluded.created_at`,
    )
    .run(
      input.sessionId,
      input.clientMessageId,
      input.response.requestId,
      input.response.traceId,
      input.text,
      input.topicKey ?? null,
      input.response.locale,
      input.response.region,
      input.response.normalizedIntent,
      input.response.answerState,
      input.response.answer.id,
      JSON.stringify(input.response.answer),
      input.response.timestamp,
    );
}

export function saveAssistantFeedback(input: {
  feedbackId: string;
  sessionId: string;
  answerId: string;
  vote: FeedbackVote;
  reason?: FeedbackReason;
}): void {
  getAssistantDb()
    .prepare(
      `INSERT INTO assistant_feedback
         (id, session_id, answer_id, vote, reason, created_at)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         session_id = excluded.session_id,
         answer_id = excluded.answer_id,
         vote = excluded.vote,
         reason = excluded.reason,
         created_at = excluded.created_at`,
    )
    .run(
      input.feedbackId,
      input.sessionId,
      input.answerId,
      input.vote,
      input.reason ?? null,
      new Date().toISOString(),
    );
}

export function clearAssistantSession(sessionId: string): void {
  const db = getAssistantDb();
  db.exec("BEGIN");
  try {
    db.prepare("DELETE FROM assistant_feedback WHERE session_id = ?").run(
      sessionId,
    );
    db.prepare("DELETE FROM assistant_messages WHERE session_id = ?").run(
      sessionId,
    );
    db.prepare("DELETE FROM assistant_sessions WHERE id = ?").run(sessionId);
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function runDbTask(operation: string, task: () => void): void {
  try {
    task();
  } catch (error) {
    console.error("assistant_db_error", {
      operation,
      name: error instanceof Error ? error.name : "unknown",
    });
  }
}
