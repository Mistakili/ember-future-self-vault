import { getMissingSlots, stateLabels } from "@/lib/ember-engine/state-machine";
import type {
  ConversationSlots,
  EmberConversation,
  EmberTheme,
  EngineDecision,
} from "@/lib/ember-engine/types";

const emotionWords = [
  "faith",
  "hopeful",
  "scared",
  "afraid",
  "tired",
  "excited",
  "uncertain",
  "proud",
  "sad",
];

function detectTheme(message: string): EmberTheme {
  const lower = message.toLowerCase();

  if (lower.includes("launch") || lower.includes("startup") || lower.includes("build")) return "goal";
  if (lower.includes("move") || lower.includes("new city") || lower.includes("starting")) return "transition";
  if (lower.includes("scared") || lower.includes("fear") || lower.includes("afraid")) return "fear";
  if (lower.includes("promise")) return "promise";
  if (lower.includes("proud") || lower.includes("accepted") || lower.includes("won")) return "achievement";
  if (lower.includes("hope") || lower.includes("faith") || lower.includes("god")) return "hope";

  return "unknown";
}

function answerQuality(message: string) {
  const words = message.trim().split(/\s+/).filter(Boolean);

  if (words.length <= 2) return "short" as const;
  if (words.length <= 6) return "workable" as const;
  return "rich" as const;
}

function baseSlots(): ConversationSlots {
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

export function buildFallbackDecision(
  conversation: EmberConversation,
  userMessage: string,
): EngineDecision {
  const quality = answerQuality(userMessage);
  const theme = detectTheme(userMessage);
  const lower = userMessage.toLowerCase();
  const filledSlots = baseSlots();
  const shortRecovery = quality === "short";

  if (conversation.state === "arrival") {
    filledSlots.initialIntent = userMessage;
    filledSlots.primaryTheme = theme;
    filledSlots.coreEventOrGoal = userMessage;

    return {
      assistantMessage: shortRecovery
        ? "That is enough to begin. Is this mostly about hope, pressure, fear, or becoming someone new?"
        : "Something in this feels worth keeping. What made you want to preserve it today?",
      state: conversation.state,
      shouldAdvance: !shortRecovery,
      nextState: "spark_discovery",
      confidence: shortRecovery ? 0.45 : 0.75,
      filledSlots,
      missingSlots: getMissingSlots(conversation.state, filledSlots),
      detectedTheme: theme,
      userAnswerQuality: quality,
      recoveryMode: shortRecovery ? "short_answer" : "none",
      suggestedUiStageLabel: stateLabels[conversation.state],
      internalSummaryUpdate: `The user began with: ${userMessage}`,
    };
  }

  if (conversation.state === "spark_discovery") {
    filledSlots.coreEventOrGoal = conversation.slots.coreEventOrGoal ?? userMessage;
    filledSlots.whyNow = userMessage;
    filledSlots.primaryTheme = theme === "unknown" ? conversation.slots.primaryTheme : theme;

    return {
      assistantMessage: "That gives this Ember a clearer shape. What feels most at stake for you?",
      state: conversation.state,
      shouldAdvance: true,
      nextState: "context_gathering",
      confidence: 0.72,
      filledSlots,
      missingSlots: [],
      detectedTheme: filledSlots.primaryTheme ?? "unknown",
      userAnswerQuality: quality,
      recoveryMode: "none",
      suggestedUiStageLabel: stateLabels[conversation.state],
      internalSummaryUpdate: `${conversation.memory.summary} The moment matters now because: ${userMessage}`.trim(),
    };
  }

  if (conversation.state === "context_gathering") {
    filledSlots.currentSituation = conversation.slots.currentSituation ?? userMessage;
    filledSlots.stakes = userMessage;
    filledSlots.specificDetails = userMessage
      .split(/[,.]/)
      .map((detail) => detail.trim())
      .filter((detail) => detail.length > 3)
      .slice(0, 3);

    return {
      assistantMessage:
        "There is something real in that. What are you feeling as you say it plainly?",
      state: conversation.state,
      shouldAdvance: true,
      nextState: "emotional_truth",
      confidence: 0.72,
      filledSlots,
      missingSlots: [],
      detectedTheme: conversation.slots.primaryTheme ?? theme,
      userAnswerQuality: quality,
      recoveryMode: "none",
      suggestedUiStageLabel: stateLabels[conversation.state],
      internalSummaryUpdate: `${conversation.memory.summary} The stakes include: ${userMessage}`.trim(),
    };
  }

  if (conversation.state === "emotional_truth") {
    const emotion = emotionWords.find((word) => lower.includes(word)) ?? userMessage;

    filledSlots.primaryEmotion = emotion;
    filledSlots.fearOrTension = userMessage;
    filledSlots.hiddenTruth = `This moment carries ${emotion}, and it matters enough to preserve.`;

    return {
      assistantMessage:
        "Let's hold that carefully. When your future self opens this, what do you hope they remember?",
      state: conversation.state,
      shouldAdvance: true,
      nextState: "future_self_orientation",
      confidence: 0.74,
      filledSlots,
      missingSlots: [],
      detectedTheme: conversation.slots.primaryTheme ?? theme,
      userAnswerQuality: quality,
      recoveryMode: "none",
      suggestedUiStageLabel: stateLabels[conversation.state],
      internalSummaryUpdate: `${conversation.memory.summary} Emotionally, the user described: ${userMessage}`.trim(),
    };
  }

  if (conversation.state === "future_self_orientation") {
    filledSlots.hopeForFuture = userMessage;
    filledSlots.messageToFutureSelf = userMessage;

    return {
      assistantMessage:
        "Before this becomes a letter, write one promise to your future self exactly as you want it preserved.",
      state: conversation.state,
      shouldAdvance: true,
      nextState: "final_words",
      confidence: 0.78,
      filledSlots,
      missingSlots: [],
      detectedTheme: conversation.slots.primaryTheme ?? theme,
      userAnswerQuality: quality,
      recoveryMode: "none",
      suggestedUiStageLabel: stateLabels[conversation.state],
      internalSummaryUpdate: `${conversation.memory.summary} The future-self message is: ${userMessage}`.trim(),
    };
  }

  if (conversation.state === "final_words") {
    filledSlots.emberPromise = userMessage;

    return {
      assistantMessage:
        "Good. We have the shape of it now: the moment, what it means, and the promise in your own words.",
      state: conversation.state,
      shouldAdvance: true,
      nextState: "readiness_check",
      confidence: 0.86,
      filledSlots,
      missingSlots: [],
      detectedTheme: conversation.slots.primaryTheme ?? theme,
      userAnswerQuality: quality,
      recoveryMode: "none",
      suggestedUiStageLabel: stateLabels[conversation.state],
      internalSummaryUpdate: `${conversation.memory.summary} The Ember Promise is: ${userMessage}`.trim(),
    };
  }

  return {
    assistantMessage:
      "There is enough here to preserve. When you are ready, we can turn it into your Ember.",
    state: conversation.state,
    shouldAdvance: false,
    nextState: "readiness_check",
    confidence: 0.9,
    filledSlots,
    missingSlots: [],
    detectedTheme: conversation.slots.primaryTheme ?? theme,
    userAnswerQuality: quality,
    recoveryMode: "none",
    suggestedUiStageLabel: stateLabels[conversation.state],
    internalSummaryUpdate: conversation.memory.summary,
  };
}
