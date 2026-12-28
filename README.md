This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Assistant local database and model

- Initialize the local SQLite database used for assistant sessions, messages, and feedback:

```bash
npm run db:init
```

  The database is stored at `data/assistant.sqlite` by default. Override it with
  `ASSISTANT_DB_PATH` in `.env.local`.

- For general (non-Zoikorum) questions, the assistant uses a local Ollama model
  when available. Copy `.env.example` to `.env.local` and set:

```bash
ASSISTANT_OLLAMA_URL=http://localhost:11434
ASSISTANT_OLLAMA_MODEL=qwen2.5:1.5b
```

  Start Ollama and make sure the model is pulled (`ollama pull qwen2.5:1.5b`).
  Without a reachable model, general questions fall back to a safe notice while
  published Zoikorum answers continue to work.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
