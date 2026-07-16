import { Badge } from "@/components/ui/badge";

type EmberStatusBadgeProps = {
  status: "locked" | "unlocked";
};

export function EmberStatusBadge({ status }: EmberStatusBadgeProps) {
  return (
    <Badge variant={status === "unlocked" ? "warm" : "secondary"}>
      {status === "unlocked" ? "Unlocked" : "Locked"}
    </Badge>
  );
}
