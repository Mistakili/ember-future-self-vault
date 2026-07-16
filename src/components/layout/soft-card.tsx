import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SoftCardProps = {
  children: ReactNode;
  className?: string;
};

export function SoftCard({ children, className }: SoftCardProps) {
  return (
    <section
      className={cn(
        "rounded-lg border bg-card/80 p-6 shadow-sm backdrop-blur md:p-8",
        className,
      )}
    >
      {children}
    </section>
  );
}
