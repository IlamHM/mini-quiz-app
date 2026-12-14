# BelajarPas

A small Next.js 16 quiz app: answer 8 questions, get your score, and have your
submission saved to Firestore (local emulator).

## Features

- **`/`** — landing page with intro and CTA.
- **`/quiz`** — 8-question quiz flow.
- **`/result`** — score page (session-guarded; takes you back to `/quiz` if you
  haven't finished).
- Quiz submissions are saved to **Firestore Emulator** — local-only data,
  **no production deployment**.

## Prerequisites

- Node.js (LTS)
- `firebase-tools` — used via `npx`, **no global install needed**.

## Setup

```bash
npm install
cp .env.example .env.local   # demo values work as-is
```

## Run locally

Terminal 1 — start the Firebase Emulator Suite:

```bash
npx firebase emulators:start
```

- Firestore: http://localhost:8080
- Auth: http://localhost:9099
- Emulator UI: http://localhost:4000

Terminal 2 — start the dev server:

```bash
npm run dev
```

Open http://localhost:3000.

## Quality commands

```bash
npm test            # unit tests (Vitest)
npm run typecheck   # TypeScript, no emit
npm run lint        # ESLint
```

## Notes

- All data stays in the local emulators; restarting the emulators clears it.
- There is no production Firebase project or deployment configured.
