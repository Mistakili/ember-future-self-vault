import { buildTimeSnapshot } from "@/lib/ember-artifacts/snapshot";
import type { EmberArtifact } from "@/lib/ember-artifacts/types";
import type { EmberConversation } from "@/lib/ember-engine/types";

const stopWords = new Set([
  "about",
  "after",
  "apps",
  "because",
  "being",
  "from",
  "full",
  "have",
  "into",
  "just",
  "literally",
  "that",
  "this",
  "through",
  "trying",
  "unknown",
  "with",
  "your",
]);

function compact(value: Array<string | null | undefined>) {
  return value.filter((item): item is string => Boolean(item?.trim()));
}

function cleanText(value: string) {
  return value
    .trim()
    .replace(/^lol[\s,.-]*/i, "")
    .replace(/\bi'm\b/gi, "I'm")
    .replace(/\bim\b/gi, "I'm")
    .replace(/\bthoough\b/gi, "though")
    .replace(/\bdrwon\b/gi, "drown")
    .replace(/\bin few days\b/gi, "in a few days")
    .replace(/\bi\b/g, "I")
    .replace(/\s+/g, " ");
}

function asSentence(value: string) {
  const cleaned = cleanText(value);
  if (!cleaned) return "";

  return /[.!?]$/.test(cleaned) ? cleaned : `${cleaned}.`;
}

function titleCase(value: string) {
  return value
    .split(/[\s_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getUserMessages(conversation: EmberConversation) {
  return conversation.messages
    .filter((message) => message.role === "user")
    .map((message) => cleanText(message.content))
    .filter(Boolean);
}

function getTextCorpus(conversation: EmberConversation) {
  return compact([
    conversation.memory.summary,
    ...getUserMessages(conversation),
    conversation.slots.coreEventOrGoal,
    conversation.slots.whyNow,
    conversation.slots.stakes,
    conversation.slots.primaryEmotion,
    conversation.slots.hopeForFuture,
    conversation.slots.emberPromise,
  ]).join(" ");
}

function getAdditionalMemory(conversation: EmberConversation) {
  const userMessages = getUserMessages(conversation);
  const promise = conversation.slots.emberPromise;
  const lastMessage = userMessages.at(-1);

  if (!lastMessage || !promise) return null;
  if (lastMessage === cleanText(promise)) return null;

  return lastMessage.length > 20 ? lastMessage : null;
}

function normalizeReason(value: string) {
  const cleaned = cleanText(value);

  if (/^trying to/i.test(cleaned)) {
    return cleaned.replace(/^trying to/i, "I was trying to");
  }

  return cleaned;
}

function normalizeHope(value: string) {
  return cleanText(value).replace(/^that\s+/i, "");
}

function buildTitle(conversation: EmberConversation) {
  const corpus = getTextCorpus(conversation).toLowerCase();

  if (corpus.includes("faith") && (corpus.includes("fire") || corpus.includes("water"))) {
    return "Faith Through the Fire";
  }

  if (corpus.includes("faith")) return "Holding Onto Faith";
  if (corpus.includes("rent")) return "Before Rent Was Due";
  if (corpus.includes("graduation")) return "After Graduation";
  if (corpus.includes("launch") || corpus.includes("startup")) return "Before the Launch";
  if (corpus.includes("starting over") || corpus.includes("trying again")) return "Starting Again";

  const theme = conversation.slots.primaryTheme;
  if (theme && theme !== "unknown") return titleCase(theme);

  return "A Moment Worth Keeping";
}

function buildSpark(conversation: EmberConversation) {
  const corpus = getTextCorpus(conversation).toLowerCase();
  const hope = conversation.slots.hopeForFuture ?? conversation.slots.messageToFutureSelf;

  if (corpus.includes("faith") && corpus.includes("rent")) {
    return "You were running on empty, but still holding onto faith.";
  }

  if (corpus.includes("faith")) {
    return "You wanted to remember the faith you had before the answer came.";
  }

  if (hope) return asSentence(hope);

  return "A reminder from a moment that mattered.";
}

function buildKeywords(conversation: EmberConversation) {
  const words = getTextCorpus(conversation)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 3)
    .filter((word) => !stopWords.has(word));

  return [...new Set(words)].slice(0, 12);
}

function buildFaithLetter(conversation: EmberConversation, emberPromise: string) {
  const slots = conversation.slots;
  const additionalMemory = getAdditionalMemory(conversation);
  const parts = compact([
    "Dear future me,",
    "",
    "I am writing this from a hard place.",
    slots.coreEventOrGoal ? asSentence(slots.coreEventOrGoal) : null,
    "",
    "But I am not writing this as someone who has given up.",
    "I am writing because I still have faith in God.",
    slots.whyNow ? `I wanted to preserve this because ${asSentence(normalizeReason(slots.whyNow))}` : null,
    slots.stakes ? `What is close and real right now: ${asSentence(slots.stakes)}` : null,
    "",
    slots.hopeForFuture
      ? `When I open this later, remember this: ${asSentence(normalizeHope(slots.hopeForFuture))}`
      : null,
    additionalMemory ? asSentence(additionalMemory) : null,
    "",
    `My promise: "${emberPromise}"`,
    "",
    "Please remember this version of me clearly.",
    "I did not have proof yet.",
    "I had faith.",
  ]);

  return parts.join("\n");
}

function buildGeneralLetter(conversation: EmberConversation, emberPromise: string) {
  const slots = conversation.slots;
  const additionalMemory = getAdditionalMemory(conversation);
  const parts = compact([
    "Dear future me,",
    "",
    slots.initialIntent
      ? `I am writing this because ${asSentence(slots.initialIntent).toLowerCase()}`
      : "I am writing this because this moment matters.",
    slots.whyNow ? `I wanted to preserve it because ${asSentence(normalizeReason(slots.whyNow))}` : null,
    slots.stakes ? `What feels close right now: ${asSentence(slots.stakes)}` : null,
    slots.primaryEmotion ? `Right now, I feel ${asSentence(slots.primaryEmotion).toLowerCase()}` : null,
    "",
    slots.hopeForFuture ? `When I open this later, I hope I remember ${asSentence(normalizeHope(slots.hopeForFuture))}` : null,
    additionalMemory ? asSentence(additionalMemory) : null,
    "",
    `My promise: "${emberPromise}"`,
    "",
    "Please remember this version of me clearly.",
    "I did not have everything figured out.",
    "I cared enough to pause and keep this.",
  ]);

  return parts.join("\n");
}

export function buildFallbackArtifact(conversation: EmberConversation): EmberArtifact {
  const emberPromise = conversation.slots.emberPromise ?? "I will remember why this mattered.";
  const corpus = getTextCorpus(conversation).toLowerCase();
  const memoryKeywords = buildKeywords(conversation);

  return {
    title: buildTitle(conversation),
    spark: buildSpark(conversation),
    letter: corpus.includes("faith")
      ? buildFaithLetter(conversation, emberPromise)
      : buildGeneralLetter(conversation, emberPromise),
    emberPromise,
    timeSnapshot: buildTimeSnapshot(conversation),
    memoryKeywords:
      memoryKeywords.length >= 5
        ? memoryKeywords
        : [...memoryKeywords, "memory", "future", "promise"].slice(0, 5),
  };
}
