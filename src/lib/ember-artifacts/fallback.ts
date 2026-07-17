import { buildTimeSnapshot } from "@/lib/ember-artifacts/snapshot";
import type { EmberArtifact } from "@/lib/ember-artifacts/types";
import type { EmberConversation } from "@/lib/ember-engine/types";

function compact(value: Array<string | null | undefined>) {
  return value.filter((item): item is string => Boolean(item?.trim()));
}

function titleCase(value: string) {
  return value
    .split(/[\s_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function buildTitle(conversation: EmberConversation) {
  const slots = conversation.slots;

  if (slots.primaryTheme && slots.primaryTheme !== "unknown") {
    return titleCase(slots.primaryTheme);
  }

  if (slots.coreEventOrGoal) {
    return slots.coreEventOrGoal.split(/\s+/).slice(0, 5).join(" ");
  }

  return "A Moment Worth Keeping";
}

function buildKeywords(conversation: EmberConversation) {
  const slots = conversation.slots;
  const source = compact([
    slots.primaryTheme,
    slots.coreEventOrGoal,
    slots.whyNow,
    slots.currentSituation,
    slots.stakes,
    slots.primaryEmotion,
    slots.hopeForFuture,
    ...slots.specificDetails,
  ]).join(" ");

  const words = source
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 3)
    .filter((word) => !["this", "that", "with", "from", "your", "about", "because"].includes(word));

  return [...new Set(words)].slice(0, 12);
}

export function buildFallbackArtifact(conversation: EmberConversation): EmberArtifact {
  const slots = conversation.slots;
  const title = buildTitle(conversation);
  const emberPromise = slots.emberPromise ?? "I will remember why this mattered.";
  const spark =
    slots.messageToFutureSelf ??
    slots.hopeForFuture ??
    slots.coreEventOrGoal ??
    "A reminder from a moment that mattered.";

  const letterParts = compact([
    "Dear future me,",
    "",
    slots.initialIntent
      ? `I am writing this because ${slots.initialIntent}.`
      : "I am writing this because this moment matters.",
    slots.whyNow ? `It matters now because ${slots.whyNow}.` : null,
    slots.stakes ? `What feels at stake is this: ${slots.stakes}.` : null,
    slots.primaryEmotion ? `Right now, I feel ${slots.primaryEmotion}.` : null,
    slots.hiddenTruth ? `The truth underneath it is: ${slots.hiddenTruth}` : null,
    slots.hopeForFuture ? `When I open this later, I hope I remember ${slots.hopeForFuture}.` : null,
    "",
    `My promise: "${emberPromise}"`,
    "",
    "Please remember this version of me clearly.",
    "",
    "I did not have everything figured out.",
    "I cared enough to pause and keep this.",
  ]);

  const memoryKeywords = buildKeywords(conversation);

  return {
    title,
    spark,
    letter: letterParts.join("\n"),
    emberPromise,
    timeSnapshot: buildTimeSnapshot(conversation),
    memoryKeywords:
      memoryKeywords.length >= 5
        ? memoryKeywords
        : [...memoryKeywords, "memory", "future", "promise"].slice(0, 5),
  };
}
