export type TimeSnapshot = {
  writtenAt: string;
  localDate: string;
  timeLabel: string;
  theme: string | null;
  workingOn: string | null;
  feeling: string | null;
  selfDescription: string | null;
  capturedFrom: ("conversation" | "system_time")[];
};

export type EmberArtifact = {
  title: string;
  spark: string;
  letter: string;
  emberPromise: string;
  timeSnapshot: TimeSnapshot;
  memoryKeywords: string[];
};

export type ArtifactGenerationResult = {
  artifact: EmberArtifact;
  source: "openai" | "fallback";
};
