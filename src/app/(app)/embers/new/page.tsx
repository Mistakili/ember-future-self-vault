import { EmberConversationDemo } from "@/components/conversation/ember-conversation-demo";
import { PageHeader } from "@/components/layout/page-header";

export default function NewEmberPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Create Ember"
        title="Start with what feels true right now."
        description="A quiet conversation that turns this moment into something your future self can return to."
      />
      <EmberConversationDemo />
    </div>
  );
}
