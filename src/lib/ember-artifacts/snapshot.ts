import type { EmberConversation } from "@/lib/ember-engine/types";
import type { TimeSnapshot } from "@/lib/ember-artifacts/types";

function getTimeLabel(date: Date) {
  const hour = date.getHours();

  if (hour < 5) return "late night";
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  if (hour < 21) return "evening";

  return "night";
}

function formatLocalDate(date: Date) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function includesAny(value: string, terms: string[]) {
  const lower = value.toLowerCase();

  return terms.some((term) => lower.includes(term));
}

function summarizeWorkingOn(value: string | null) {
  if (!value) return null;

  if (includesAny(value, ["rent", "loan", "zero", "faith", "god"])) {
    return "Getting through this pressure with faith";
  }

  if (includesAny(value, ["ember", "startup", "launch", "ship", "product"])) {
    return "Building something meaningful";
  }

  if (includesAny(value, ["graduation", "student", "school", "final year"])) {
    return "Stepping into what comes after school";
  }

  if (includesAny(value, ["starting over", "trying again", "begin again"])) {
    return "Beginning again";
  }

  return value.length > 72 ? `${value.slice(0, 69).trim()}...` : value;
}

export function buildTimeSnapshot(conversation: EmberConversation, now = new Date()): TimeSnapshot {
  const slots = conversation.slots;

  return {
    writtenAt: now.toISOString(),
    localDate: formatLocalDate(now),
    timeLabel: `${new Intl.DateTimeFormat("en", { weekday: "long" }).format(now)} ${getTimeLabel(now)}`,
    theme: slots.primaryTheme && slots.primaryTheme !== "unknown" ? slots.primaryTheme : null,
    workingOn: summarizeWorkingOn(slots.coreEventOrGoal),
    feeling: slots.primaryEmotion,
    selfDescription: slots.hiddenTruth,
    capturedFrom: ["conversation", "system_time"],
  };
}
