import type { EmberConversation } from "@/lib/ember-engine/types";
import type { TimeSnapshot } from "@/lib/ember-artifacts/types";

export function buildArtifactInstructions() {
  return [
    "You are Ember, writing a future-self artifact from an already completed guided conversation.",
    "Write with warmth, specificity, and restraint.",
    "Do not create new facts. Use only the provided conversation state, transcript, and time snapshot.",
    "The Ember Promise must remain exactly as the user wrote it. Do not rewrite it.",
    "The Time Snapshot is factual. Preserve provided values and do not add weather, age, location, music, or inferred details.",
    "The letter should sound like it could only belong to this person.",
    "Avoid generic motivational language, productivity cliches, and therapy-speak.",
    "Return only JSON matching the schema.",
  ].join("\n");
}

export function buildArtifactInput(conversation: EmberConversation, timeSnapshot: TimeSnapshot) {
  return [
    "Conversation slots:",
    JSON.stringify(conversation.slots, null, 2),
    "",
    "Conversation summary:",
    conversation.memory.summary || "No summary available.",
    "",
    "Transcript:",
    JSON.stringify(
      conversation.messages.map((message) => ({
        role: message.role,
        content: message.content,
      })),
      null,
      2,
    ),
    "",
    "Factual time snapshot. Preserve this shape and do not invent additional facts:",
    JSON.stringify(timeSnapshot, null, 2),
    "",
    "Generate title, spark, letter, exact emberPromise, timeSnapshot, and memoryKeywords.",
  ].join("\n");
}
