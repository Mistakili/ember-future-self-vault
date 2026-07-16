import Link from "next/link";
import { Flame } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SoftCard } from "@/components/layout/soft-card";

export function EmptyDashboardState() {
  return (
    <SoftCard className="flex flex-col items-start gap-5">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <Flame className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold">No Embers yet</h2>
        <p className="max-w-xl leading-7 text-muted-foreground">
          Your first Ember will begin with a conversation and end as a sealed
          letter to your future self.
        </p>
      </div>
      <Button asChild>
        <Link href="/embers/new">Light an Ember</Link>
      </Button>
    </SoftCard>
  );
}
