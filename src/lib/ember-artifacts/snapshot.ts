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

export function buildTimeSnapshot(conversation: EmberConversation, now = new Date()): TimeSnapshot {
  const slots = conversation.slots;

  return {
    writtenAt: now.toISOString(),
    localDate: formatLocalDate(now),
    timeLabel: `${new Intl.DateTimeFormat("en", { weekday: "long" }).format(now)} ${getTimeLabel(now)}`,
    theme: slots.primaryTheme && slots.primaryTheme !== "unknown" ? slots.primaryTheme : null,
    workingOn: slots.coreEventOrGoal,
    feeling: slots.primaryEmotion,
    selfDescription: slots.hiddenTruth,
    capturedFrom: ["conversation", "system_time"],
  };
}
