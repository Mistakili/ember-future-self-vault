"use client";

import type { EmberArtifact } from "@/lib/ember-artifacts/types";
import { buildDemoEmbers } from "@/lib/ember-vault/demo-seeds";
import type { SealedEmber } from "@/lib/ember-vault/types";

export const emberVaultStorageKey = "ember:vault";

export function loadLocalVault(): SealedEmber[] {
  const rawVault = window.localStorage.getItem(emberVaultStorageKey);

  if (!rawVault) return [];

  try {
    const parsedVault = JSON.parse(rawVault) as SealedEmber[];
    return Array.isArray(parsedVault) ? parsedVault : [];
  } catch {
    window.localStorage.removeItem(emberVaultStorageKey);
    return [];
  }
}

export function findLocalEmber(id: string) {
  return loadLocalVault().find((ember) => ember.id === id) ?? null;
}

export function saveSealedEmber(artifact: EmberArtifact, unlockAt: string): SealedEmber {
  const sealedEmber: SealedEmber = {
    id: crypto.randomUUID(),
    artifact,
    unlockAt,
    sealedAt: new Date().toISOString(),
    status: "sealed",
  };

  const vault = loadLocalVault();
  window.localStorage.setItem(emberVaultStorageKey, JSON.stringify([sealedEmber, ...vault]));

  return sealedEmber;
}

export function seedDemoVault() {
  const existingVault = loadLocalVault();
  const demoEmbers = buildDemoEmbers();
  const existingIds = new Set(existingVault.map((ember) => ember.id));
  const nextVault = [
    ...demoEmbers.filter((ember) => !existingIds.has(ember.id)),
    ...existingVault,
  ];

  window.localStorage.setItem(emberVaultStorageKey, JSON.stringify(nextVault));

  return nextVault;
}
