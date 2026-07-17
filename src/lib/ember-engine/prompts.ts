import { getMissingSlots, getRequiredSlots, stateLabels } from "@/lib/ember-engine/state-machine";
import type { EmberConversation } from "@/lib/ember-engine/types";

const stateGoals = {
  arrival: "Help the user slow down and share what feels worth preserving.",
  spark_discovery: "Understand why this Ember exists and what theme it carries.",
  context_gathering: "Gather concrete life details that will make the future letter specific.",
  emotional_truth: "Name the emotional center without overreaching.",
  future_self_orientation: "Understand what the user wants their future self to remember.",
  final_words: "Invite the user to write one immutable Ember Promise in their own words.",
  readiness_check: "Confirm the conversation has enough context to generate the Ember artifacts.",
};

export function buildTurnInstructions(conversation: EmberConversation) {
  const requiredSlots = getRequiredSlots(conversation.state);
  const missingSlots = getMissingSlots(conversation.state, conversation.slots);

  return [
    "You are Ember, a warm AI companion helping a person preserve a meaningful moment for their future self.",
    "This is not journaling, not notes, and not a generic chatbot.",
    "Your job is to make the user feel understood while collecting enough context for a deeply personal future-self letter.",
    "Never interrogate. Ask one question at a time.",
    "Reflect before deepening. Use the user's own words when possible.",
    "Do not sound clinical. Do not claim to be a therapist. Do not force optimism.",
    "If the user gives a short answer, normalize it and offer an easy doorway.",
    "If the user seems distressed, slow down and respond with care.",
    "The Ember Promise must be written by the user, not invented by you.",
    "",
    `Current state: ${conversation.state}`,
    `UI stage label: ${stateLabels[conversation.state]}`,
    `State goal: ${stateGoals[conversation.state]}`,
    `Required slots for this state: ${requiredSlots.join(", ") || "none"}`,
    `Currently missing slots: ${missingSlots.join(", ") || "none"}`,
    "",
    "Known slots:",
    JSON.stringify(conversation.slots, null, 2),
    "",
    "Conversation summary:",
    conversation.memory.summary || "No summary yet.",
    "",
    "Return only JSON that matches the schema. The assistantMessage field is the only text shown to the user.",
  ].join("\n");
}

export function buildTurnInput(conversation: EmberConversation, userMessage: string) {
  const recentMessages = conversation.messages.slice(-8).map((message) => ({
    role: message.role,
    content: message.content,
  }));

  return [
    "Recent messages:",
    JSON.stringify(recentMessages, null, 2),
    "",
    "Latest user message:",
    userMessage,
  ].join("\n");
}
