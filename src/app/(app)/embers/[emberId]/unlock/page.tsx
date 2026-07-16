import { Composer } from "@/components/conversation/composer";
import { ConversationPanel } from "@/components/conversation/conversation-panel";
import { MessageBubble } from "@/components/conversation/message-bubble";
import { ReflectionPanel } from "@/components/reflection/reflection-panel";
import { PageHeader } from "@/components/layout/page-header";

export default function UnlockEmberPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Unlock"
        title="Look back with gentleness."
        description="AI reflection and encouragement will be implemented in the unlock flow."
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        <ConversationPanel>
          <MessageBubble role="assistant">
            Before we open the comparison, what has changed since you wrote this?
          </MessageBubble>
          <Composer />
        </ConversationPanel>
        <ReflectionPanel />
      </div>
    </div>
  );
}
