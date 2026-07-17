import type {
  ConversationSlots,
  ConversationState,
  EmberConversation,
  EngineDecision,
} from "@/lib/ember-engine/types";

export const stateLabels: Record<ConversationState, string> = {
  arrival: "Beginning",
  spark_discovery: "Finding the spark",
  context_gathering: "Gathering the moment",
  emotional_truth: "Finding the heart",
  future_self_orientation: "Looking forward",
  final_words: "Choosing the promise",
  readiness_check: "Ready to write",
};

const nextStateByState: Record<ConversationState, ConversationState> = {
  arrival: "spark_discovery",
  spark_discovery: "context_gathering",
  context_gathering: "emotional_truth",
  emotional_truth: "future_self_orientation",
  future_self_orientation: "final_words",
  final_words: "readiness_check",
  readiness_check: "readiness_check",
};

const requiredSlotsByState: Record<ConversationState, (keyof ConversationSlots)[]> = {
  arrival: ["initialIntent"],
  spark_discovery: ["coreEventOrGoal", "whyNow", "primaryTheme"],
  context_gathering: ["currentSituation", "stakes", "specificDetails"],
  emotional_truth: ["primaryEmotion", "fearOrTension", "hiddenTruth"],
  future_self_orientation: ["hopeForFuture", "messageToFutureSelf"],
  final_words: ["emberPromise"],
  readiness_check: [],
};

export function createEmptySlots(): ConversationSlots {
  return {
    initialIntent: null,
    primaryTheme: null,
    coreEventOrGoal: null,
    whyNow: null,
    currentSituation: null,
    relevantBackstory: null,
    stakes: null,
    specificDetails: [],
    primaryEmotion: null,
    secondaryEmotion: null,
    fearOrTension: null,
    hiddenTruth: null,
    futureContext: null,
    hopeForFuture: null,
    messageToFutureSelf: null,
    possibleFutureDifficulty: null,
    emberPromise: null,
  };
}

export function createConversation(id = crypto.randomUUID()): EmberConversation {
  const now = new Date().toISOString();

  return {
    id,
    state: "arrival",
    messages: [
      {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "I’m here with you. What’s happening in your life right now that feels worth preserving for your future self?",
        createdAt: now,
      },
    ],
    slots: createEmptySlots(),
    memory: {
      summary: "",
      userTone: null,
      sensitivities: [],
    },
    turnCount: 0,
    updatedAt: now,
  };
}

export function getRequiredSlots(state: ConversationState) {
  return requiredSlotsByState[state];
}

export function getMissingSlots(state: ConversationState, slots: ConversationSlots) {
  return getRequiredSlots(state).filter((slot) => {
    const value = slots[slot];

    if (Array.isArray(value)) {
      return value.length === 0;
    }

    return value === null || value === "";
  });
}

export function mergeSlots(
  currentSlots: ConversationSlots,
  filledSlots: Partial<ConversationSlots>,
): ConversationSlots {
  const mergedSlots = { ...currentSlots };

  for (const [key, value] of Object.entries(filledSlots) as [
    keyof ConversationSlots,
    ConversationSlots[keyof ConversationSlots],
  ][]) {
    if (key === "specificDetails") continue;
    if (value === null || value === "") continue;

    Object.assign(mergedSlots, { [key]: value });
  }

  return {
    ...mergedSlots,
    specificDetails: [
      ...new Set([
        ...currentSlots.specificDetails,
        ...(filledSlots.specificDetails ?? []),
      ]),
    ],
  };
}

export function applyDecision(
  conversation: EmberConversation,
  userMessage: string,
  decision: EngineDecision,
): EmberConversation {
  const now = new Date().toISOString();
  const slots = mergeSlots(conversation.slots, decision.filledSlots);
  const missingSlots = getMissingSlots(conversation.state, slots);
  const canAdvance =
    decision.shouldAdvance &&
    decision.recoveryMode !== "safety" &&
    decision.confidence >= 0.6 &&
    missingSlots.length === 0;

  const nextState = canAdvance ? nextStateByState[conversation.state] : conversation.state;

  return {
    ...conversation,
    state: nextState,
    messages: [
      ...conversation.messages,
      {
        id: crypto.randomUUID(),
        role: "user",
        content: userMessage,
        createdAt: now,
      },
      {
        id: crypto.randomUUID(),
        role: "assistant",
        content: decision.assistantMessage,
        createdAt: now,
      },
    ],
    slots,
    memory: {
      ...conversation.memory,
      summary: decision.internalSummaryUpdate || conversation.memory.summary,
    },
    turnCount: conversation.turnCount + 1,
    updatedAt: now,
  };
}

export function isReadyForLetter(conversation: EmberConversation) {
  return conversation.state === "readiness_check" && getMissingSlots("final_words", conversation.slots).length === 0;
}
