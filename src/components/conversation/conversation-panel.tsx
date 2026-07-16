import type { ReactNode } from "react";

import { SoftCard } from "@/components/layout/soft-card";

type ConversationPanelProps = {
  children: ReactNode;
};

export function ConversationPanel({ children }: ConversationPanelProps) {
  return <SoftCard className="space-y-6">{children}</SoftCard>;
}
