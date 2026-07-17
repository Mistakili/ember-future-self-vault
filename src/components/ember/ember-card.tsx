import Link from "next/link";
import { Flame } from "lucide-react";

import { EmberStatusBadge } from "@/components/ember/ember-status-badge";
import { getSealDateCopy, getUnlockCopy } from "@/lib/ember-vault/dates";
import type { SealedEmber } from "@/lib/ember-vault/types";

type EmberCardProps = {
  ember: SealedEmber;
};

export function EmberCard({ ember }: EmberCardProps) {
  const unlockCopy = getUnlockCopy(ember.unlockAt);
  const isUnlocked = unlockCopy === "Ready to open";

  return (
    <Link
      className="group grid gap-4 p-5 transition-colors hover:bg-secondary/40 md:grid-cols-[1fr_auto] md:items-center md:p-6"
      href={`/embers/${ember.id}`}
    >
      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <Flame className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="space-y-2">
            <h2 className="font-serif text-3xl leading-tight tracking-normal">
              {ember.artifact.title}
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
              &quot;{ember.artifact.spark}&quot;
            </p>
          </div>
        </div>
        <p className="pl-11 text-sm text-muted-foreground">
          Sealed {getSealDateCopy(ember.sealedAt)}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 pl-11 md:flex-col md:items-end md:pl-0">
        <EmberStatusBadge status={isUnlocked ? "unlocked" : "locked"} />
        <p className="text-sm font-medium text-foreground">{unlockCopy}</p>
      </div>
    </Link>
  );
}
