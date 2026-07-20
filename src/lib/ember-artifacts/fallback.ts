import { buildTimeSnapshot } from "@/lib/ember-artifacts/snapshot";
import type { EmberArtifact } from "@/lib/ember-artifacts/types";
import type { EmberConversation } from "@/lib/ember-engine/types";

const stopWords = new Set([
  "about",
  "after",
  "apps",
  "because",
  "being",
  "days",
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

function includesAny(value: string, terms: string[]) {
  const lower = value.toLowerCase();

  return terms.some((term) => lower.includes(term));
}

function truncate(value: string, maxLength = 120) {
  const cleaned = cleanText(value);

  if (cleaned.length <= maxLength) return cleaned;

  const sliced = cleaned.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(" ");

  return `${sliced.slice(0, lastSpace > 40 ? lastSpace : maxLength).trim()}...`;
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

function buildMomentReading(conversation: EmberConversation) {
  const corpus = getTextCorpus(conversation);
  const lower = corpus.toLowerCase();

  return {
    hasFaith: lower.includes("faith") || lower.includes("god"),
    hasMoneyPressure: includesAny(lower, ["rent", "loan", "zero", "bills", "money"]),
    hasFireWater: includesAny(lower, ["fire", "water", "waters", "drown", "burn"]),
    hasStartup: includesAny(lower, ["startup", "launch", "ship", "product", "build"]),
    hasSchool: includesAny(lower, ["graduation", "student", "school", "final year"]),
    hasStartingOver: includesAny(lower, ["starting over", "trying again", "begin again"]),
    core: conversation.slots.coreEventOrGoal ?? conversation.slots.initialIntent,
    whyNow: conversation.slots.whyNow,
    stakes: conversation.slots.stakes,
    feeling: conversation.slots.primaryEmotion,
    hope: conversation.slots.hopeForFuture ?? conversation.slots.messageToFutureSelf,
    additionalMemory: getAdditionalMemory(conversation),
  };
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
  const reading = buildMomentReading(conversation);
  const parts = compact([
    "Dear future me,",
    "",
    reading.hasMoneyPressure
      ? "I am writing this from a place where the pressure is not abstract."
      : "I am writing this from a hard place.",
    reading.core ? asSentence(truncate(reading.core, 180)) : null,
    "",
    reading.hasMoneyPressure
      ? "The rent is close. The options feel thin. The numbers do not look kind."
      : null,
    "But this Ember was not written by someone who had given up.",
    reading.feeling && reading.feeling.toLowerCase().includes("faith")
      ? "You said it plainly: you were not sad. You were feeling faith."
      : "You were still reaching for faith.",
    reading.whyNow ? `You wanted to preserve this because ${asSentence(normalizeReason(reading.whyNow))}` : null,
    "",
    reading.hasFireWater
      ? "You described this moment like passing through waters and fire, trusting that neither would get the final word."
      : null,
    reading.hope
      ? `When this opens, remember this: ${asSentence(normalizeHope(reading.hope))}`
      : null,
    reading.additionalMemory && !reading.hasFireWater ? asSentence(reading.additionalMemory) : null,
    "",
    `My promise: "${emberPromise}"`,
    "",
    "Please remember the person who wrote this.",
    "Not because everything was solved.",
    "Because even here, with very little in hand, I still believed God would carry me through.",
  ]);

  return parts.join("\n");
}

function buildGeneralLetter(conversation: EmberConversation, emberPromise: string) {
  const reading = buildMomentReading(conversation);
  const opening = (() => {
    if (reading.hasStartup) {
      return "I am writing this before the thing has proven itself.";
    }

    if (reading.hasSchool) {
      return "I am writing this from the edge of a season that is about to change.";
    }

    if (reading.hasStartingOver) {
      return "I am writing this from the quiet, difficult place of beginning again.";
    }

    return reading.core
      ? `I am writing this because ${asSentence(truncate(reading.core, 160))}`
      : "I am writing this because this moment matters.";
  })();

  const parts = compact([
    "Dear future me,",
    "",
    opening,
    reading.whyNow ? `I wanted to preserve it because ${asSentence(normalizeReason(reading.whyNow))}` : null,
    reading.stakes ? `What feels close right now is this: ${asSentence(reading.stakes)}` : null,
    reading.feeling ? `Underneath it, I feel ${asSentence(reading.feeling)}` : null,
    "",
    reading.hope ? `When I open this later, I hope I remember ${asSentence(normalizeHope(reading.hope))}` : null,
    reading.additionalMemory ? asSentence(reading.additionalMemory) : null,
    "",
    `My promise: "${emberPromise}"`,
    "",
    "Please remember the person who stopped long enough to keep this.",
    "Not the polished version.",
    "This one.",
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
