import Link from "next/link";

import { EmberStatusBadge } from "@/components/ember/ember-status-badge";
import { Countdown } from "@/components/ember/countdown";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type EmberCardProps = {
  id: string;
  title: string;
  status: "locked" | "unlocked";
  unlockLabel: string;
};

export function EmberCard({ id, title, status, unlockLabel }: EmberCardProps) {
  return (
    <Link href={`/embers/${id}`}>
      <Card className="transition-colors hover:bg-card/70">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <CardTitle>{title}</CardTitle>
            <EmberStatusBadge status={status} />
          </div>
        </CardHeader>
        <CardContent>
          <Countdown label={unlockLabel} />
        </CardContent>
      </Card>
    </Link>
  );
}
