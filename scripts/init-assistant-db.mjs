import { initAssistantDb } from "../lib/assistant/db.ts";

const dbPath = initAssistantDb();
console.log(`Assistant SQLite database ready: ${dbPath}`);
