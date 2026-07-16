import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type CenteredPanelProps = {
  children: ReactNode;
  className?: string;
};

export function CenteredPanel({ children, className }: CenteredPanelProps) {
  return (
    <main className={cn("mx-auto flex min-h-svh w-full max-w-4xl flex-col px-6 py-10", className)}>
      {children}
    </main>
  );
}
