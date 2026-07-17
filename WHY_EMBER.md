# Why Ember Exists

Ember helps people preserve the moments that shape who they become.

Every year, people make promises to themselves. They begin again, take risks, survive difficult seasons, choose courage, and quietly hope their future selves will understand what it took to keep going.

Most of those moments disappear. Not because they did not matter, but because life moved on.

Ember exists to protect those moments.

## What Ember Is

Ember is an AI-powered future-self vault.

It guides a person through a warm conversation, helps them name what matters, turns that conversation into a future-self letter, and seals the moment until a chosen date.

When the Ember unlocks, the user does not simply open a file. They return to a version of themselves.

## What Ember Is Not

Ember is not a journaling app.

Journaling asks users to keep writing. Ember asks users to pause once, preserve something meaningful, and return when the time is right.

Ember is not a notes app.

Notes store information. Ember preserves emotional context.

Ember is not a productivity tool.

The goal is not to optimize the user. The goal is to help them remember who they were when something mattered.

## Product Philosophy

Ember is built around one promise:

> Help people preserve meaningful moments.

Every feature must support the Create -> Seal -> Unlock experience.

The product should feel minimal, warm, and premium. It should create stillness, not urgency. It should avoid generic chatbot patterns and avoid making vulnerability feel like data entry.

The emotional experience is the product.

## Why Ceremony Matters

Important memories deserve more than a save button.

Ember uses ceremony because ceremony changes how people relate to an action. A letter that is sealed, waited for, and unlocked later carries more emotional weight than text sitting in a document.

The seal ritual makes the moment feel intentional.

The unlock ritual creates anticipation:

1. The Ember has waited.
2. The user remembers who wrote it.
3. The Time Snapshot appears.
4. The Promise appears.
5. The letter fades in.
6. Reflection begins only after the user has had time to read.

Silence is part of the experience.

## The Artifact Model

Each Ember contains:

- Title
- Spark
- Letter
- Time Snapshot
- Ember Promise
- Memory Keywords

The letter is the emotional artifact.

The Time Snapshot is the factual memory anchor.

The Ember Promise is the user's exact sentence, preserved without rewriting.

Memory Keywords make future search and reflection possible as the Vault grows.

## How GPT-5.6 Is Used

GPT-5.6 is not used as a generic chatbot.

It is used as a thoughtful conversational guide and writing partner inside an application-owned experience.

The application owns:

- conversation state
- stage transitions
- slot tracking
- artifact structure
- sealing state
- unlock state

The model helps with:

- warm follow-up questions
- emotional reflection
- extracting meaningful context
- generating the future-self letter
- creating title, spark, and keywords

This separation matters. Ember should feel emotionally intelligent without handing product control to the model.

## How Codex Accelerated Development

Codex helped move Ember from concept to vertical slice quickly by acting as a product-minded engineering partner.

It supported:

- architecture planning
- conversation design
- state-machine design
- Next.js scaffolding
- artifact generation
- local demo persistence
- dashboard implementation
- unlock ritual implementation
- verification through typecheck, lint, and production builds

The result is not just a mockup. Ember has a working product loop:

Landing -> Conversation -> Artifact -> Review -> Seal -> Vault -> Unlock

## Demo Narrative

The demo should not begin with UI.

It should begin with the human problem:

> Every year, we make promises to ourselves.
>
> Most of them disappear.
>
> Not because they did not matter,
>
> but because life moved on.
>
> So we built Ember.

The demo should make judges imagine their own Ember.

## Future Roadmap

Near-term:

- Improve prompt quality until Ember has a distinct voice.
- Add the reflection engine.
- Polish mobile layouts and animation timing.
- Add Supabase persistence after the demo loop is strong.

Later:

- Authentication and cross-device Vault sync.
- Email or calendar-based unlock reminders.
- Optional enrichments such as location, weather, music, photos, or voice notes with explicit user permission.
- Semantic search across Memory Keywords.
- Longitudinal reflection across many Embers.

## Craft Rule

No new product features should be added unless they improve the core Create -> Seal -> Unlock experience.

Ship memories, not features.
