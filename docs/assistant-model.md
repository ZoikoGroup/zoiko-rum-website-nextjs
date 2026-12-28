# Assistant model fallback

The assistant's deterministic layer (curated answers, extracted FAQ knowledge
base, keyword intents) handles the published topics. When a message is not
mapped to any published content, the assistant can ask a local AI model for a
general answer.

## What triggers the model fallback

- A question about general knowledge that is not about Zoikorum (for example,
  "What is an SLA?", "What is the capital of Japan?", "Who is the president
  of the United States?").
- A low-confidence site question (for example, "What is the difference
  between a professional and a firm?") where no strong curated or FAQ match
  exists. In that case the model receives the closest published excerpts.
- Any other unmatched message.

## What the model is told

- Published Zoikorum excerpts are used only as published facts. The model is
  instructed not to invent Zoikorum facts, prices, policies, or commitments.
- General questions are answered from the model's general knowledge.
- It must not claim access to accounts, contracts, payments, verification
  records, or support cases, and it must not ask for secrets.
- Output is limited to plain text (no markdown) and at most about 160 words.

The generated answer is marked as `limited` and carries a caveat that it may
not reflect published guidance.

## Configuration

By default, in development, the assistant looks for a local Ollama model at
`http://localhost:11434`. Set the following to change it:

- `ASSISTANT_OLLAMA_URL` - Ollama base URL (default `http://localhost:11434`).
- `ASSISTANT_OLLAMA_MODEL` - Ollama model name (default `qwen2.5:1.5b`).
- `ASSISTANT_MODEL_PROVIDER=off` - disable the model entirely.
- `ASSISTANT_MODEL_PROVIDER=ollama` - force Ollama.
- `ASSISTANT_MODEL_PROVIDER=openai` (or `openai-compatible`) - use an
  OpenAI-compatible endpoint; requires `ASSISTANT_OPENAI_API_KEY`,
  `ASSISTANT_OPENAI_BASE_URL`, and `ASSISTANT_OPENAI_MODEL`.

See `.env.example` for a starting point.

## Offline behavior

Without a reachable model (or when disabled), unmatched questions receive the
`general_fallback` answer: a short explanation that no published source was
found, with links to the main published topics.
