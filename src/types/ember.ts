export type EmberStatus = "draft" | "sealed" | "unlocked" | "reflected";

export type EmberSummary = {
  id: string;
  title: string | null;
  status: EmberStatus;
  unlockAt: string | null;
};
