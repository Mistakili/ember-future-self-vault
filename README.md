# Ember

Ember helps people preserve the moments that shape who they become.

It is an AI-powered future-self vault: a user has a quiet guided conversation, Ember turns that conversation into a letter to their future self, and the letter is sealed until a chosen date. When it unlocks, Ember slows the user down before revealing the memory and helping them reflect.

Ember is not a journaling app. It is not a notes app. The ceremony is the product.

> Ship memories, not features.

## Demo

Live app:

https://you-are-the-lead-founding-engineer.vercel.app

Recommended judge flow:

1. Open the landing page.
2. Click **Light an Ember**.
3. Complete the guided conversation.
4. Generate the Ember.
5. Review the letter, Promise, Snapshot, and Spark.
6. Seal it.
7. Open **The Vault**.
8. Use **Load demo Vault** for pre-seeded locked and unlocked Embers.
9. Open **Before the Launch** to experience the unlock ritual.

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

## Tech Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-style primitives
- Supabase client/server scaffolding
- OpenAI Responses API integration
- LocalStorage-backed demo persistence
- Vercel deployment ready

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

If `OPENAI_API_KEY` is not set, Ember uses a local fallback generator so the full demo loop still works.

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
