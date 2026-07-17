"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

import { MessageBubble } from "@/components/conversation/message-bubble";
import { ArtifactReview } from "@/components/ember/artifact-review";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createConversation, getMissingSlots, stateLabels } from "@/lib/ember-engine/state-machine";
import type { EmberArtifact } from "@/lib/ember-artifacts/types";
import type { EmberConversation } from "@/lib/ember-engine/types";
import { saveSealedEmber } from "@/lib/ember-vault/local-vault";
import type { SealedEmber } from "@/lib/ember-vault/types";

const storageKey = "ember:create-conversation";
const artifactStorageKey = "ember:create-artifact";

type TurnResponse = {
  conversation: EmberConversation;
  decisionSource: "openai" | "fallback";
};

type ArtifactResponse = {
  artifact: EmberArtifact;
  source: "openai" | "fallback";
};

const generationSteps = [
  "Gathering the ember...",
  "Finding what mattered most...",
  "Writing something worth returning to...",
];

export function EmberConversationDemo() {
  const [conversation, setConversation] = useState<EmberConversation>(() => createConversation());
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState<string | null>(null);
  const [artifact, setArtifact] = useState<EmberArtifact | null>(null);
  const [artifactSource, setArtifactSource] = useState<"openai" | "fallback">("fallback");
  const [unlockAt, setUnlockAt] = useState("");
  const [isSealing, setIsSealing] = useState(false);
  const [sealError, setSealError] = useState<string | null>(null);
  const [sealedEmber, setSealedEmber] = useState<SealedEmber | null>(null);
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

    const savedArtifact = window.localStorage.getItem(artifactStorageKey);

    if (!savedArtifact) return;

    try {
      setArtifact(JSON.parse(savedArtifact) as EmberArtifact);
    } catch {
      window.localStorage.removeItem(artifactStorageKey);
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
    setArtifact(null);
    setSealedEmber(null);
    setUnlockAt("");
    setSealError(null);
    setGenerationStep(null);
    setError(null);
    window.localStorage.setItem(storageKey, JSON.stringify(nextConversation));
    window.localStorage.removeItem(artifactStorageKey);
  }

  async function generateArtifact() {
    if (isGenerating) return;

    setIsGenerating(true);
    setError(null);
    setArtifact(null);

    try {
      for (const step of generationSteps) {
        setGenerationStep(step);
        await new Promise((resolve) => setTimeout(resolve, 700));
      }

      const response = await fetch("/api/embers/artifacts/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ conversation }),
      });

      if (!response.ok) {
        throw new Error("Artifact generation failed.");
      }

      const payload = (await response.json()) as ArtifactResponse;
      setArtifact(payload.artifact);
      setArtifactSource(payload.source);
      setSealedEmber(null);
      setSealError(null);
      window.localStorage.setItem(artifactStorageKey, JSON.stringify(payload.artifact));
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Something went wrong.");
    } finally {
      setIsGenerating(false);
      setGenerationStep(null);
    }
  }

  async function sealEmber() {
    if (!artifact || isSealing) return;

    const selectedDate = unlockAt ? new Date(`${unlockAt}T00:00:00`) : null;

    if (!selectedDate || Number.isNaN(selectedDate.getTime())) {
      setSealError("Choose an unlock date first.");
      return;
    }

    if (selectedDate.getTime() <= Date.now()) {
      setSealError("Choose a future unlock date.");
      return;
    }

    setIsSealing(true);
    setSealError(null);

    await new Promise((resolve) => setTimeout(resolve, 900));

    const sealed = saveSealedEmber(artifact, selectedDate.toISOString());
    setSealedEmber(sealed);
    setIsSealing(false);
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <section className="rounded-lg border bg-card/80 p-5 shadow-sm">
          <div className="mb-5 flex flex-col gap-2 border-b pb-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Sprint 2 artifact generation</p>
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
              disabled={isSending || isGenerating}
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                {isSending ? "Thinking with you..." : `Decision source: ${decisionSource}`}
              </p>
              <div className="flex gap-2">
                {conversation.state === "readiness_check" ? (
                  <Button
                    disabled={isGenerating}
                    onClick={generateArtifact}
                    type="button"
                    variant="secondary"
                  >
                    Generate Ember
                  </Button>
                ) : null}
                <Button disabled={isSending || isGenerating || !message.trim()} type="submit">
                  Send
                </Button>
              </div>
            </div>
            {generationStep ? (
              <p className="rounded-lg bg-secondary px-4 py-3 text-sm text-secondary-foreground">
                {generationStep}
              </p>
            ) : null}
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

      {artifact ? (
        <ArtifactReview
          artifact={artifact}
          isSealing={isSealing}
          onSeal={sealEmber}
          onUnlockAtChange={setUnlockAt}
          sealError={sealError}
          sealedEmber={sealedEmber}
          source={artifactSource}
          unlockAt={unlockAt}
        />
      ) : null}
    </div>
  );
}
