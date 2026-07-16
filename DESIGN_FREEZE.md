**No new product features may be added unless they improve the core Create -> Seal -> Unlock experience.**

# Ember Design Freeze

Ember helps people preserve the moments that shape who they become.

This is not a journaling app, a notes app, or a generic goal tracker. The product centers on a single emotional loop:

1. Create an Ember through a warm guided conversation.
2. Seal the moment as a future-self artifact.
3. Unlock it later through a reflective ritual.

## Frozen Artifact Model

Each sealed Ember contains:

- Title
- Spark
- Letter
- Time Snapshot
- Ember Promise
- Memory Keywords

## Time Snapshot

The Time Snapshot preserves the factual context of the moment. It must not invent details.

For the MVP, include only:

- Automatically known facts with high confidence, such as written date and local time.
- Details explicitly provided by the user during the conversation.

Example:

```json
{
  "written_at": "2026-07-16T20:42:00+01:00",
  "local_date": "July 16, 2026",
  "time_label": "Thursday evening",
  "theme": "Starting something meaningful",
  "working_on": "Ember",
  "feeling": "Hopeful but uncertain",
  "self_description": "Someone who's finally trying",
  "captured_from": ["conversation", "system_time"]
}
```

Weather, location, music, photos, voice notes, and similar enrichments are explicitly out of MVP unless the user provides them directly.

## Ember Promise

Every Ember ends with exactly one immutable line chosen by the user.

The Ember Promise is not AI-generated. It remains exactly as written.

Examples:

> I promise I won't stop trying.

> I will ship my first product.

> Even if I'm scared, I'll begin.

When an Ember unlocks, the Promise appears before the letter, snapshot, or reflection.

## Memory Keywords

Memory Keywords are hidden metadata extracted for future retrieval.

They should capture people, places, themes, emotions, projects, seasons, and meaningful life contexts from the conversation.

They are stored for future search and organization, but they are not part of the first visible MVP experience.

## Unlock Ritual

Unlocking must create anticipation.

The letter should not appear immediately. The user should first be invited to remember the person who wrote the Ember.

Core unlock sequence:

1. Ember is ready.
2. Take a moment.
3. Ask: "Before we open this, what do you remember about the person who wrote it?"
4. User answers.
5. Show the Ember Promise.
6. Reveal the Time Snapshot.
7. Fade in the Letter.
8. Begin reflection.

## Implementation Discipline

Do not add new product concepts before the MVP is working.

Improve polish, reliability, and emotional clarity before expanding scope.

The target is one unforgettable Create -> Seal -> Unlock experience.
