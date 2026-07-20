# Ember Devpost Draft

## Project Name

Ember

## Tagline

A future-self vault for preserving meaningful moments.

## Category

Apps for Your Life

## Project Description

Every year, people make promises to themselves. Most of those promises disappear, not because they did not matter, but because life moved on.

Ember helps people preserve the moments that shape who they become.

It is an AI-powered future-self vault. A user starts with what feels true, has a quiet guided conversation, and Ember turns that exchange into a heartfelt letter to their future self. The user chooses one immutable Ember Promise in their own words, reviews a Time Snapshot built only from known or explicitly provided details, then seals the Ember until a future date.

When an Ember unlocks, the app does not simply reveal a letter. It slows the user down first. Ember asks what they remember about the person who wrote it, shows the original snapshot, reveals the letter, and then helps them reflect on what changed, what stayed, and what still matters.

Ember is not journaling. It is a product about intentional memory.

## What It Does

- Guides the user through a warm, non-generic AI conversation.
- Extracts enough context to preserve the moment without interrogating the user.
- Generates a title, Spark, future-self letter, Time Snapshot, and memory keywords.
- Preserves the user's Ember Promise exactly as written.
- Seals the Ember until a chosen unlock date.
- Shows locked and unlocked Embers in The Vault.
- Creates a ceremonial unlock experience with reflection.
- Includes seeded demo Embers so judges can test the full loop immediately.

## How GPT-5.6 Is Used

GPT-5.6 powers the language-sensitive parts of Ember:

- Conversation guidance
- Memory extraction
- Artifact generation
- Reflection after unlock

The model does not control the application state. Ember uses an app-owned state machine to decide what stage the conversation is in, which slots are filled, what information is still missing, and when the flow can advance. GPT-5.6 provides warmth, interpretation, and writing quality inside those boundaries.

This separation lets Ember feel emotionally intelligent without becoming unpredictable.

## How Codex Was Used

Codex accelerated the entire build:

- Scaffolding the Next.js 15 App Router project.
- Creating the reusable component structure and shared layout.
- Implementing the conversation engine, artifact generation pipeline, Vault, dashboard, and unlock ritual.
- Debugging hydration/runtime errors and local dev server issues.
- Preparing Vercel deployment and GitHub publishing.
- Iterating on README, product documentation, and submission framing.

Codex made the engineering fast enough that the team could spend more time on the product's emotional quality: the voice, pacing, scope discipline, and demo story.

## Key Decisions

- We froze v1 scope around Create -> Seal -> Unlock.
- We chose localStorage for the demo instead of spending hackathon time on auth plumbing.
- We made the app, not the model, responsible for state transitions.
- We banned generic motivational language from the AI voice.
- We made the Time Snapshot factual instead of guessing private details.
- We made the Ember Promise user-authored and immutable.

## Why It Is Different

ChatGPT can help write a letter. Ember helps create a memory.

The difference is the full experience: guided conversation, Promise, Snapshot, sealing ritual, Vault, anticipation, and unlock reflection. GPT-5.6 is essential, but the product is not "ChatGPT in a nice UI." Ember gives words context over time.

## Demo Links

Live app:

https://ember-future-self.vercel.app

Code:

https://github.com/Mistakili/ember-future-self-vault

## Demo Video Outline

1. "Every year, we make promises to ourselves. Most of them disappear."
2. Create a new Ember from a real moment.
3. Show the AI-guided conversation.
4. Generate and review the letter, Spark, Promise, and Snapshot.
5. Seal the Ember.
6. Open The Vault.
7. Load demo Vault.
8. Open the unlocked founder Ember.
9. Show the unlock ritual and reflection.
10. Explain clearly how GPT-5.6 and Codex were used.

## Judge Testing Notes

For the fastest test, open the deployed app, go to **The Vault**, click **Load demo Vault**, then open **Before the Launch**.

To test creation, click **Light an Ember** and complete the conversation. The app supports fallback generation if no OpenAI key is configured, so the full loop remains testable.
