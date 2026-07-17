import type { EmberArtifact } from "@/lib/ember-artifacts/types";
import type { SealedEmber } from "@/lib/ember-vault/types";

function daysFromNow(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(9, 0, 0, 0);
  return date.toISOString();
}

function artifact(
  title: string,
  spark: string,
  letter: string,
  emberPromise: string,
  feeling: string,
  selfDescription: string,
  keywords: string[],
): EmberArtifact {
  return {
    title,
    spark,
    letter,
    emberPromise,
    timeSnapshot: {
      writtenAt: "2026-07-17T20:42:00+01:00",
      localDate: "July 17, 2026",
      timeLabel: "Friday evening",
      theme: "starting something meaningful",
      workingOn: title,
      feeling,
      selfDescription,
      capturedFrom: ["conversation", "system_time"],
    },
    memoryKeywords: keywords,
  };
}

export function buildDemoEmbers(): SealedEmber[] {
  return [
    {
      id: "demo-founder-launch",
      status: "sealed",
      sealedAt: daysFromNow(-90),
      unlockAt: daysFromNow(-1),
      artifact: artifact(
        "Before the Launch",
        "You believed before you had proof.",
        [
          "Dear future me,",
          "",
          "Tonight, you are standing right before the thing becomes real. Ember is still fragile. The demo is not perfect. You are not sure whether anyone will understand why this matters.",
          "",
          "But you do understand it. You know this is not just another AI app. It is a way to preserve the moments people usually lose. That belief is enough to begin.",
          "",
          "If you are reading this after the launch, remember the version of you who kept building before there was applause. Remember that uncertainty was here, but it did not get the final vote.",
          "",
          "My promise: \"I will ship before I feel ready.\"",
          "",
          "Keep this fire alive.",
        ].join("\n"),
        "I will ship before I feel ready.",
        "hopeful but uncertain",
        "Someone who believed before anyone else could",
        ["startup", "launch", "ember", "fear", "belief", "shipping"],
      ),
    },
    {
      id: "demo-student-graduation",
      status: "sealed",
      sealedAt: daysFromNow(-12),
      unlockAt: daysFromNow(1),
      artifact: artifact(
        "Final Year Courage",
        "You cared, even when fear made you freeze.",
        [
          "Dear future me,",
          "",
          "You are starting your final year with more pressure than you want to admit. Everyone sees the milestone. Fewer people see how much courage it takes to keep showing up when you are afraid of disappointing yourself.",
          "",
          "Please remember that procrastination was not proof that you did not care. Sometimes it was fear wearing a familiar face.",
          "",
          "When this opens, I hope you can look back with gentleness. Whether everything went perfectly or not, I hope you know you kept trying.",
          "",
          "My promise: \"Please remember I was trying.\"",
          "",
          "Some promises take longer than we expect.",
        ].join("\n"),
        "Please remember I was trying.",
        "scared but still hopeful",
        "Someone who cared more than they knew how to show",
        ["graduation", "student", "pressure", "fear", "family", "future"],
      ),
    },
    {
      id: "demo-starting-over",
      status: "sealed",
      sealedAt: daysFromNow(-30),
      unlockAt: daysFromNow(83),
      artifact: artifact(
        "Learning to Begin Again",
        "You were kinder than you realized.",
        [
          "Dear future me,",
          "",
          "This has been a hard year. You are not trying to become impressive right now. You are trying to become whole again, slowly enough that it actually lasts.",
          "",
          "There are days when beginning again feels embarrassing, as if you should already be further along. But the truth is simpler and more generous: you are still here.",
          "",
          "If you are reading this later, I hope you remember the quiet bravery of rebuilding without needing everyone to see it.",
          "",
          "My promise: \"Even if I start small, I will start.\"",
          "",
          "You're still becoming.",
        ].join("\n"),
        "Even if I start small, I will start.",
        "tired but willing",
        "Someone learning to be gentle with themselves",
        ["starting over", "healing", "failure", "kindness", "beginning", "courage"],
      ),
    },
  ];
}
