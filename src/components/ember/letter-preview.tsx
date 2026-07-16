import { SoftCard } from "@/components/layout/soft-card";

type LetterPreviewProps = {
  children: React.ReactNode;
};

export function LetterPreview({ children }: LetterPreviewProps) {
  return (
    <SoftCard className="font-serif text-2xl leading-10 text-foreground">
      {children}
    </SoftCard>
  );
}
