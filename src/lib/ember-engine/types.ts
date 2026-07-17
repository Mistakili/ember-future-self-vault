export const conversationStates = [
  "arrival",
  "spark_discovery",
  "context_gathering",
  "emotional_truth",
  "future_self_orientation",
  "final_words",
  "readiness_check",
] as const;

export type ConversationState = (typeof conversationStates)[number];

export type ConversationRole = "assistant" | "user";

export type AnswerQuality = "rich" | "workable" | "short" | "unclear" | "resistant" | "distressed";

export type RecoveryMode = "none" | "short_answer" | "unclear" | "emotional_support" | "safety";

export type EmberTheme =
  | "goal"
  | "transition"
  | "fear"
  | "hope"
  | "promise"
  | "achievement"
  | "grief"
  | "uncertainty"
  | "relationship"
  | "identity"
  | "unknown";

export type ConversationMessage = {
  id: string;
  role: ConversationRole;
  content: string;
  createdAt: string;
};

export type ConversationSlots = {
  initialIntent: string | null;
  primaryTheme: EmberTheme | null;
  coreEventOrGoal: string | null;
  whyNow: string | null;
  currentSituation: string | null;
  relevantBackstory: string | null;
  stakes: string | null;
  specificDetails: string[];
  primaryEmotion: string | null;
  secondaryEmotion: string | null;
  fearOrTension: string | null;
  hiddenTruth: string | null;
  futureContext: string | null;
  hopeForFuture: string | null;
  messageToFutureSelf: string | null;
  possibleFutureDifficulty: string | null;
  emberPromise: string | null;
};

export type ConversationMemory = {
  summary: string;
  userTone: string | null;
  sensitivities: string[];
};

export type EmberConversation = {
  id: string;
  state: ConversationState;
  messages: ConversationMessage[];
  slots: ConversationSlots;
  memory: ConversationMemory;
  turnCount: number;
  updatedAt: string;
};

export type EngineDecision = {
  assistantMessage: string;
  state: ConversationState;
  shouldAdvance: boolean;
  nextState: ConversationState;
  confidence: number;
  filledSlots: Partial<ConversationSlots>;
  missingSlots: string[];
  detectedTheme: EmberTheme;
  userAnswerQuality: AnswerQuality;
  recoveryMode: RecoveryMode;
  suggestedUiStageLabel: string;
  internalSummaryUpdate: string;
};
