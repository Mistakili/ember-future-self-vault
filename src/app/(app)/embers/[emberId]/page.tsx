import { LetterPreview } from "@/components/ember/letter-preview";
import { EmberStatusBadge } from "@/components/ember/ember-status-badge";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";

export default function EmberDetailPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <PageHeader
          eyebrow="Ember"
          title="A sealed letter waits here."
          description="Locked-state access rules will be added with business logic."
        />
        <EmberStatusBadge status="locked" />
      </div>
      <LetterPreview>
        The generated future-self letter will appear here after the create flow is
        implemented.
      </LetterPreview>
      <Button disabled>Begin reflection</Button>
    </div>
  );
}
