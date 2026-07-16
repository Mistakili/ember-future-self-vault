import { SoftCard } from "@/components/layout/soft-card";

export function ReflectionPanel() {
  return (
    <SoftCard className="space-y-4">
      <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
        Reflection
      </p>
      <p className="text-lg leading-8 text-muted-foreground">
        The unlock reflection experience will compare the original hope with what
        actually happened.
      </p>
    </SoftCard>
  );
}
