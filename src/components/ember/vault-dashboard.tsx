"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { EmptyDashboardState } from "@/components/ember/empty-dashboard-state";
import { EmberCard } from "@/components/ember/ember-card";
import { Button } from "@/components/ui/button";
import { loadLocalVault, seedDemoVault } from "@/lib/ember-vault/local-vault";
import type { SealedEmber } from "@/lib/ember-vault/types";

export function VaultDashboard() {
  const [embers, setEmbers] = useState<SealedEmber[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    setEmbers(loadLocalVault());
    setHasLoaded(true);
  }, []);

  if (!hasLoaded) {
    return (
      <div className="rounded-lg border bg-card/70 p-8 text-muted-foreground">
        Opening the Vault...
      </div>
    );
  }

  if (embers.length === 0) {
    return <EmptyDashboardState onSeedDemo={() => setEmbers(seedDemoVault())} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl leading-7 text-muted-foreground">
          These are not files. They are moments waiting for the right version of you.
        </p>
        <Button asChild>
          <Link href="/embers/new">Light another Ember</Link>
        </Button>
      </div>

      <div className="divide-y rounded-lg border bg-card/75 shadow-sm">
        {embers.map((ember) => (
          <EmberCard key={ember.id} ember={ember} />
        ))}
      </div>
    </div>
  );
}
