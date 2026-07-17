"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

import { MessageBubble } from "@/components/conversation/message-bubble";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createConversation, getMissingSlots, stateLabels } from "@/lib/ember-engine/state-machine";
import type { EmberConversation } from "@/lib/ember-engine/types";

const storageKey = "ember:create-conversation";

type TurnResponse = {
  conversation: EmberConversation;
  decisionSource: "openai" | "fallback";
};

export function EmberConversationDemo() {
  const [conversation, setConversation] = useState<EmberConversation>(() => createConversation());
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [decisionSource, setDecisionSource] = useState<"openai" | "fallback" | "local">("local");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);

    if (!saved) return;

    try {
      setConversation(JSON.parse(saved) as EmberConversation);
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(conversation));
  }, [conversation]);

  const missingSlots = useMemo(
    () => getMissingSlots(conversation.state, conversation.slots),
    [conversation],
  );

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!message.trim() || isSending) return;

    setIsSending(true);
    setError(null);

    try {
      const response = await fetch("/api/embers/conversation/turn", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          conversation,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error("Conversation turn failed.");
      }

      const payload = (await response.json()) as TurnResponse;
      setConversation(payload.conversation);
      setDecisionSource(payload.decisionSource);
      setMessage("");
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Something went wrong.");
    } finally {
      setIsSending(false);
    }
  }

  function resetConversation() {
    const nextConversation = createConversation();
    setConversation(nextConversation);
    setDecisionSource("local");
    setMessage("");
    setError(null);
    window.localStorage.setItem(storageKey, JSON.stringify(nextConversation));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
      <section className="rounded-lg border bg-card/80 p-5 shadow-sm">
        <div className="mb-5 flex flex-col gap-2 border-b pb-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Sprint 1 conversation engine</p>
            <h2 className="text-2xl font-semibold">{stateLabels[conversation.state]}</h2>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={resetConversation}>
            Reset
          </Button>
        </div>

        <div className="space-y-4">
          {conversation.messages.map((item) => (
            <MessageBubble key={item.id} role={item.role}>
              {item.content}
            </MessageBubble>
          ))}
        </div>

        <form className="mt-6 grid gap-3" onSubmit={sendMessage}>
          <Textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Write as much or as little as you want."
            disabled={isSending}
          />
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              {isSending ? "Thinking with you..." : `Decision source: ${decisionSource}`}
            </p>
            <Button disabled={isSending || !message.trim()} type="submit">
              Send
            </Button>
          </div>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </form>
      </section>

      <aside className="rounded-lg border bg-card/70 p-5 shadow-sm">
        <div className="space-y-5">
          <div>
            <p className="text-sm text-muted-foreground">Current state</p>
            <p className="font-medium">{conversation.state}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Missing slots</p>
            <p className="text-sm">{missingSlots.length ? missingSlots.join(", ") : "None"}</p>
          </div>
          <div>
            <p className="mb-2 text-sm text-muted-foreground">Filled slots</p>
            <pre className="max-h-[32rem] overflow-auto rounded-md bg-secondary p-3 text-xs leading-5">
              {JSON.stringify(conversation.slots, null, 2)}
            </pre>
          </div>
        </div>
      </aside>
    </div>
  );
}
