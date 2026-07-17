import type { EmberArtifact } from "@/lib/ember-artifacts/types";

export type SealedEmber = {
  id: string;
  artifact: EmberArtifact;
  unlockAt: string;
  sealedAt: string;
  status: "sealed";
};
