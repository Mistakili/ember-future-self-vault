import { EmberCard } from "@/components/ember/ember-card";
import { EmptyDashboardState } from "@/components/ember/empty-dashboard-state";
import { PageHeader } from "@/components/layout/page-header";

export default function DashboardPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Dashboard"
        title="Your sealed moments."
        description="A calm home for locked and unlocked Embers."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <EmberCard
          id="placeholder"
          title="A placeholder Ember"
          status="locked"
          unlockLabel="Unlock countdown will appear here."
        />
        <EmberCard
          id="placeholder-unlocked"
          title="An unlocked placeholder"
          status="unlocked"
          unlockLabel="Ready for reflection."
        />
      </div>
      <EmptyDashboardState />
    </div>
  );
}
