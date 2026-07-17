import Link from "next/link";
import { Flame } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SoftCard } from "@/components/layout/soft-card";

export type EmptyDashboardStateProps = {
  onSeedDemo?: () => void;
};

export function EmptyDashboardState({ onSeedDemo }: EmptyDashboardStateProps) {
  return (
    <SoftCard className="flex flex-col items-start gap-5">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <Flame className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="space-y-2">
        <h2 className="font-serif text-4xl leading-tight">Every story starts with a single ember.</h2>
        <p className="max-w-xl leading-7 text-muted-foreground">
          Light your first one.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/embers/new">Light an Ember</Link>
        </Button>
        {onSeedDemo ? (
          <Button onClick={onSeedDemo} type="button" variant="secondary">
            Load demo Vault
          </Button>
        ) : null}
      </div>
    </SoftCard>
  );
}
