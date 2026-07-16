import { Composer } from "@/components/conversation/composer";
import { ConversationPanel } from "@/components/conversation/conversation-panel";
import { MessageBubble } from "@/components/conversation/message-bubble";
import { TypingState } from "@/components/conversation/typing-state";
import { UnlockDatePicker } from "@/components/ember/unlock-date-picker";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";

export default function NewEmberPage() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
      <div className="space-y-8">
        <PageHeader
          eyebrow="Create Ember"
          title="Start with what feels true right now."
          description="The guided AI conversation will live here."
        />
        <ConversationPanel>
          <MessageBubble role="assistant">
            What promise, question, or turning point do you want your future self
            to remember?
          </MessageBubble>
          <TypingState />
          <Composer />
        </ConversationPanel>
      </div>
      <aside className="space-y-4 rounded-lg border bg-card/70 p-5 shadow-sm">
        <UnlockDatePicker />
        <Button className="w-full" disabled>
          Seal Ember
        </Button>
      </aside>
    </div>
  );
}
