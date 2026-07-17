import type { EmberArtifact } from "@/lib/ember-artifacts/types";
import type { SealedEmber } from "@/lib/ember-vault/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ArtifactReviewProps = {
  artifact: EmberArtifact;
  source: "openai" | "fallback";
  unlockAt: string;
  sealError: string | null;
  sealedEmber: SealedEmber | null;
  isSealing: boolean;
  onUnlockAtChange: (value: string) => void;
  onSeal: () => void;
};

export function ArtifactReview({
  artifact,
  source,
  unlockAt,
  sealError,
  sealedEmber,
  isSealing,
  onUnlockAtChange,
  onSeal,
}: ArtifactReviewProps) {
  return (
    <section
      className={
        isSealing
          ? "animate-[ember-seal_900ms_ease-in-out] rounded-lg border bg-card/85 p-6 shadow-sm md:p-8"
          : "rounded-lg border bg-card/85 p-6 shadow-sm md:p-8"
      }
    >
      <div className="mb-8 space-y-3 border-b pb-6">
        <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
          Generated Ember - {source}
        </p>
        <h2 className="font-serif text-4xl leading-tight">{artifact.title}</h2>
        <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
          {artifact.spark}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
        <aside className="space-y-5">
          <div className="rounded-lg bg-accent/70 p-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-accent-foreground">
              Ember Promise
            </p>
            <p className="font-serif text-xl leading-8">&quot;{artifact.emberPromise}&quot;</p>
          </div>

          <div className="space-y-3 rounded-lg border bg-background/70 p-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Time Snapshot
            </p>
            <dl className="space-y-2 text-sm">
              <div>
                <dt className="text-muted-foreground">Date</dt>
                <dd>{artifact.timeSnapshot.localDate}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Time</dt>
                <dd>{artifact.timeSnapshot.timeLabel}</dd>
              </div>
              {artifact.timeSnapshot.theme ? (
                <div>
                  <dt className="text-muted-foreground">Theme</dt>
                  <dd>{artifact.timeSnapshot.theme}</dd>
                </div>
              ) : null}
              {artifact.timeSnapshot.workingOn ? (
                <div>
                  <dt className="text-muted-foreground">Working on</dt>
                  <dd>{artifact.timeSnapshot.workingOn}</dd>
                </div>
              ) : null}
              {artifact.timeSnapshot.feeling ? (
                <div>
                  <dt className="text-muted-foreground">Feeling</dt>
                  <dd>{artifact.timeSnapshot.feeling}</dd>
                </div>
              ) : null}
            </dl>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Keywords
            </p>
            <div className="flex flex-wrap gap-2">
              {artifact.memoryKeywords.map((keyword) => (
                <span
                  className="rounded-full border bg-secondary px-2.5 py-1 text-xs"
                  key={keyword}
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3 rounded-lg border bg-background/70 p-4">
            <label className="grid gap-2 text-sm font-medium">
              Unlock date
              <Input
                disabled={Boolean(sealedEmber) || isSealing}
                min={new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10)}
                onChange={(event) => onUnlockAtChange(event.target.value)}
                type="date"
                value={unlockAt}
              />
            </label>
            <Button
              className="w-full"
              disabled={Boolean(sealedEmber) || isSealing}
              onClick={onSeal}
              type="button"
            >
              {isSealing ? "Sealing..." : "Seal Ember"}
            </Button>
            {sealError ? <p className="text-sm text-destructive">{sealError}</p> : null}
            {sealedEmber ? (
              <div className="rounded-md bg-secondary p-3 text-sm leading-6">
                <p className="font-medium">Your Ember is sealed.</p>
                <p className="text-muted-foreground">
                  It will wait until {new Date(sealedEmber.unlockAt).toLocaleDateString()}.
                </p>
              </div>
            ) : null}
          </div>
        </aside>

        <article className="whitespace-pre-wrap rounded-lg border bg-background/80 p-6 font-serif text-xl leading-10 shadow-sm">
          {artifact.letter}
        </article>
      </div>
    </section>
  );
}
