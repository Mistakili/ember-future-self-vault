# Ember

Ember helps people preserve the moments that shape who they become.

It is an AI-powered future-self vault: a user has a quiet guided conversation, Ember turns that conversation into a letter to their future self, and the letter is sealed until a chosen date. When it unlocks, Ember slows the user down before revealing the memory and helping them reflect.

Ember is not a journaling app. It is not a notes app. The ceremony is the product.

> Ship memories, not features.

## Demo

Live app:

https://ember-future-self.vercel.app

Recommended judge flow:

1. Open the landing page.
2. Click **Light an Ember**.
3. Complete the guided conversation.
4. Generate the Ember.
5. Review the letter, Promise, Snapshot, and Spark.
6. Seal it.
7. Open **The Vault**.
8. Use **Load demo Vault** for pre-seeded locked and unlocked Embers.
9. Click **Open demo unlock** or open **Before the Launch** to experience the unlock ritual.

## Category

**Apps for Your Life**

Ember is a consumer app for everyday life. It helps students, founders, professionals, and people in transition preserve meaningful moments before they blur into memory.

## What Exists In V1

- Landing experience
- AI-guided Create Ember flow
- Conversation state machine with slot filling
- Resume support through local browser state
- Artifact generation
- Ember title
- One-sentence Spark
- Future-self letter
- User-authored Ember Promise
- Time Snapshot from system time and explicit user input
- Memory keywords
- Review and seal experience
- Local Vault persistence
- Dashboard with locked/unlocked status and countdowns
- Unlock ritual
- Reflection panel
- Supabase scaffolding for auth and future database persistence

## Sample Data

The app includes seeded demo Embers in the Vault. On the dashboard, click **Load demo Vault** to add:

- **Before the Launch**: an unlocked founder scenario for the unlock ritual
- **Final Year Courage**: a student scenario that opens soon
- **Learning to Begin Again**: a longer-term personal reset scenario

The core Create -> Review -> Seal flow also works with a new Ember created during judging.

## Tech Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-style primitives
- Supabase client/server scaffolding
- OpenAI Responses API integration
- LocalStorage-backed demo persistence
- Vercel deployment ready

## How GPT-5.6 Is Used

GPT-5.6 powers the parts of Ember where language matters most:

- The guided conversation asks one warm, context-aware question at a time.
- The conversation engine extracts emotional and factual signals into structured slots.
- Artifact generation creates the title, Spark, letter, Time Snapshot, and memory keywords.
- Reflection compares the original Ember with what the user remembers when it unlocks.

The model does not own application state. Ember's app-owned state machine decides when the conversation advances, when enough context has been gathered, and what artifact fields are required. GPT-5.6 provides language and interpretation inside those product boundaries.

If `OPENAI_API_KEY` is not set, Ember uses a local fallback generator so judges can still test the full product loop.

For the strongest production demo, configure these Vercel environment variables:

```bash
OPENAI_API_KEY=<your_key>
OPENAI_MODEL=gpt-5.6
```

## How Codex Accelerated Ember

Codex was used throughout the build as the primary engineering collaborator:

- Scaffolded the Next.js 15 App Router architecture.
- Built reusable UI, layout, conversation, Vault, and unlock components.
- Helped implement the conversation state machine and structured artifact pipeline.
- Iterated quickly on prompt architecture, fallback behavior, routing, and local persistence.
- Debugged hydration/runtime issues, deployment issues, GitHub setup, and Vercel aliases.
- Kept typecheck, lint, and production build checks running as the product evolved.

Codex accelerated implementation. Human product judgment shaped the scope, voice, emotional pacing, and core decisions.

## Key Product Decisions

- **Freeze scope early**: v1 only improves the Create -> Seal -> Unlock experience.
- **Preserve moments, not journals**: Ember is positioned as a future-self vault, not an AI diary.
- **Application owns state; GPT owns language**: this keeps the product reliable and testable.
- **Ceremony over productivity**: sealing and unlocking are emotional rituals, not file actions.
- **Reflect more than advise**: Ember notices and preserves instead of coaching or diagnosing.
- **Local Vault before cloud persistence**: localStorage keeps the hackathon demo fast, resilient, and judge-testable without auth friction.

## Local Setup

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:3000
```

Optional environment variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5.6
```

## Quality Commands

```bash
npm run typecheck
npm run lint
npm run build
```

## Product Principles

Ember's product rules live in:

- `WHY_EMBER.md`
- `DESIGN_FREEZE.md`
- `VOICE.md`
- `RED_FLAGS.md`
- `TASK_BOARD.md`

The short version:

- Preserve moments, not notes.
- Reflect more than advise.
- Let the user remain the main character.
- No new product features unless they improve Create -> Seal -> Unlock.
- No sentence ships unless someone on the team would willingly receive it from their own past self.

## Architecture

```text
src/app
  App Router pages and API routes

src/components
  Reusable UI, layout, conversation, Ember, and reflection components

src/lib/ember-engine
  Conversation state machine, schemas, prompts, OpenAI adapter, fallback engine

src/lib/ember-artifacts
  Artifact schemas, prompts, OpenAI generation, snapshot creation, fallback generation

src/lib/ember-vault
  Local demo vault, seed Embers, date helpers

src/lib/supabase
  Supabase client, server, middleware, and generated type scaffold

src/types
  Shared TypeScript domain types
```

## Why Not Just ChatGPT?

ChatGPT can help write a letter.

Ember helps create a memory. The guided conversation, Promise, Snapshot, sealing ritual, Vault, anticipation, and unlock experience give the words context over time. GPT-5.6 supports the emotional experience, but it is not the whole product.

## Roadmap After Hackathon

- Real Supabase persistence
- Auth-gated Vaults
- Email unlock reminders
- Optional location, weather, music, photos, and voice snapshots with explicit user permission
- Deeper reflection history
- Search by memory keywords

These are intentionally out of scope for the V1 hackathon demo.

## License

MIT
