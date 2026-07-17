import { EmberConversationDemo } from "@/components/conversation/ember-conversation-demo";
import { PageHeader } from "@/components/layout/page-header";

export default function NewEmberPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Create Ember"
        title="Start with what feels true right now."
        description="Sprint 1 focuses on the AI conversation engine: typing, replies, state advancement, slot filling, and resume."
      />
      <EmberConversationDemo />
    </div>
  );
}
