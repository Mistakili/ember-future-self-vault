"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Flame } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { findLocalEmber } from "@/lib/ember-vault/local-vault";
import { getUnlockCopy, isEmberUnlocked } from "@/lib/ember-vault/dates";
import type { SealedEmber } from "@/lib/ember-vault/types";

type UnlockRitualProps = {
  emberId: string;
};

type RitualStage = "loading" | "intro" | "memory" | "transition" | "snapshot" | "letter";

export function UnlockRitual({ emberId }: UnlockRitualProps) {
  const [ember, setEmber] = useState<SealedEmber | null>(null);
  const [stage, setStage] = useState<RitualStage>("loading");
  const [memory, setMemory] = useState("");
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    const foundEmber = findLocalEmber(emberId);
    setEmber(foundEmber);
    setHasLoaded(true);

    if (foundEmber && isEmberUnlocked(foundEmber.unlockAt)) {
      setStage("intro");
      const timer = window.setTimeout(() => setStage("memory"), 2_000);
      return () => window.clearTimeout(timer);
    }

    setStage("loading");
    return undefined;
  }, [emberId]);

  function submitMemory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!memory.trim()) return;

    setStage("transition");

    window.setTimeout(() => setStage("snapshot"), 1_500);
    window.setTimeout(() => setStage("letter"), 4_200);
  }

  if (!hasLoaded) {
    return (
      <main className="flex min-h-[70svh] items-center justify-center rounded-lg border bg-card/70">
        <p className="text-muted-foreground">Opening the Vault...</p>
      </main>
    );
  }

  if (!ember) {
    return (
      <main className="mx-auto flex min-h-[70svh] max-w-2xl flex-col items-center justify-center gap-5 text-center">
        <h1 className="font-serif text-4xl">This Ember is not in this Vault.</h1>
        <p className="leading-8 text-muted-foreground">
          It may have been sealed in another browser or cleared from local storage.
        </p>
        <Button asChild>
          <Link href="/dashboard">Return to the Vault</Link>
        </Button>
      </main>
    );
  }

  if (!isEmberUnlocked(ember.unlockAt)) {
    return (
      <main className="mx-auto flex min-h-[70svh] max-w-2xl flex-col items-center justify-center gap-6 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <Flame className="h-7 w-7" aria-hidden="true" />
        </span>
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
            Still becoming
          </p>
          <h1 className="font-serif text-5xl leading-tight">{ember.artifact.title}</h1>
          <p className="text-lg leading-8 text-muted-foreground">
            {getUnlockCopy(ember.unlockAt)}.
          </p>
        </div>
        <Button asChild variant="secondary">
          <Link href="/dashboard">Return to the Vault</Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="min-h-[75svh] rounded-lg border bg-[#17110d] px-6 py-10 text-[#fffaf3] shadow-sm md:px-10">
      {stage === "intro" ? (
        <section className="flex min-h-[62svh] flex-col items-center justify-center gap-8 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f7dcc0] text-[#3a2518] shadow-[0_0_54px_rgba(247,220,192,0.35)]">
            <Flame className="h-8 w-8" aria-hidden="true" />
          </span>
          <h1 className="font-serif text-5xl leading-tight">This Ember has waited for you.</h1>
        </section>
      ) : null}

      {stage === "memory" ? (
        <section className="mx-auto flex min-h-[62svh] max-w-2xl flex-col justify-center gap-8">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.18em] text-[#d8c7b7]">
              Before we open it...
            </p>
            <h1 className="font-serif text-4xl leading-tight">
              What do you remember about the person who wrote this?
            </h1>
          </div>
          <form className="grid gap-4" onSubmit={submitMemory}>
            <Textarea
              className="border-[#4c3a2e] bg-[#231a14] text-[#fffaf3] placeholder:text-[#bda999]"
              onChange={(event) => setMemory(event.target.value)}
              placeholder="A sentence is enough."
              value={memory}
            />
            <div className="flex justify-end">
              <Button disabled={!memory.trim()} type="submit" variant="secondary">
                Continue
              </Button>
            </div>
          </form>
        </section>
      ) : null}

      {stage === "transition" ? (
        <section className="flex min-h-[62svh] items-center justify-center text-center">
          <h1 className="font-serif text-5xl leading-tight">Let&apos;s see who they were.</h1>
        </section>
      ) : null}

      {stage === "snapshot" || stage === "letter" ? (
        <section className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[20rem_1fr]">
          <aside className="space-y-5 rounded-lg border border-[#4c3a2e] bg-[#231a14]/85 p-5">
            <p className="text-sm uppercase tracking-[0.18em] text-[#d8c7b7]">Time Snapshot</p>
            <div className="space-y-5">
              <div>
                <p className="font-serif text-3xl">{ember.artifact.timeSnapshot.localDate}</p>
                <p className="text-[#d8c7b7]">{ember.artifact.timeSnapshot.timeLabel}</p>
              </div>
              {ember.artifact.timeSnapshot.workingOn ? (
                <div>
                  <p className="text-sm text-[#d8c7b7]">Working on</p>
                  <p>{ember.artifact.timeSnapshot.workingOn}</p>
                </div>
              ) : null}
              {ember.artifact.timeSnapshot.feeling ? (
                <div>
                  <p className="text-sm text-[#d8c7b7]">Feeling</p>
                  <p>{ember.artifact.timeSnapshot.feeling}</p>
                </div>
              ) : null}
              {ember.artifact.timeSnapshot.selfDescription ? (
                <div>
                  <p className="text-sm text-[#d8c7b7]">You described yourself as</p>
                  <p className="font-serif text-xl leading-8">
                    &quot;{ember.artifact.timeSnapshot.selfDescription}&quot;
                  </p>
                </div>
              ) : null}
            </div>
          </aside>

          <div className="space-y-6">
            <div className="rounded-lg bg-[#f7dcc0] p-5 text-[#3a2518]">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]">
                Ember Promise
              </p>
              <p className="font-serif text-2xl leading-9">&quot;{ember.artifact.emberPromise}&quot;</p>
            </div>

            {stage === "letter" ? (
              <article className="animate-[ember-letter-reveal_900ms_ease-out] whitespace-pre-wrap rounded-lg border border-[#4c3a2e] bg-[#fffaf3] p-7 font-serif text-xl leading-10 text-[#2f2723] shadow-sm">
                {ember.artifact.letter}
              </article>
            ) : (
              <div className="rounded-lg border border-[#4c3a2e] bg-[#231a14]/60 p-7 text-[#d8c7b7]">
                Let it breathe.
              </div>
            )}

            {stage === "letter" ? (
              <div className="rounded-lg border border-[#4c3a2e] bg-[#231a14]/85 p-5">
                <p className="mb-2 text-sm uppercase tracking-[0.18em] text-[#d8c7b7]">
                  Reflection
                </p>
                <p className="leading-8 text-[#fffaf3]">
                  Read first. When you are ready, Ember will help you reflect on what changed.
                </p>
                <p className="mt-5 font-serif text-2xl">You&apos;re still becoming.</p>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}
    </main>
  );
}
