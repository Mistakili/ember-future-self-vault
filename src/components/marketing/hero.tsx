import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-6xl content-center gap-12 px-6 pb-16 pt-10 md:grid-cols-[1.05fr_0.95fr] md:items-center">
      <div className="space-y-8">
        <div className="inline-flex items-center gap-2 rounded-full border bg-card/70 px-3 py-1 text-sm text-muted-foreground shadow-sm">
          <Flame className="h-4 w-4 text-accent-foreground" aria-hidden="true" />
          AI-powered future-self vault
        </div>
        <div className="space-y-6">
          <h1 className="text-balance font-serif text-5xl leading-[1.05] tracking-normal text-foreground md:text-7xl">
            Ember
          </h1>
          <p className="max-w-xl text-xl leading-9 text-muted-foreground">
            Capture a promise, a turning point, or a quiet hope. Seal it as a letter
            to your future self, then return when the moment is ready.
          </p>
        </div>
        <Button asChild size="lg">
          <Link href="/embers/new">
            Light an Ember
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
      <div className="rounded-lg border bg-card/75 p-8 shadow-sm backdrop-blur">
        <div className="space-y-8">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
              Future self
            </p>
            <p className="font-serif text-3xl leading-tight">
              Dear me, remember why this mattered before the world got loud again.
            </p>
          </div>
          <div className="h-px bg-border" />
          <p className="leading-8 text-muted-foreground">
            This preview is intentionally still. The real experience begins as a
            conversation, not a form.
          </p>
        </div>
      </div>
    </section>
  );
}
