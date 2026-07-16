import { cn } from "@/lib/utils";

type MessageBubbleProps = {
  role: "assistant" | "user";
  children: React.ReactNode;
};

export function MessageBubble({ role, children }: MessageBubbleProps) {
  return (
    <div
      className={cn(
        "max-w-[80%] rounded-lg px-4 py-3 text-sm leading-7",
        role === "assistant"
          ? "bg-secondary text-secondary-foreground"
          : "ml-auto bg-primary text-primary-foreground",
      )}
    >
      {children}
    </div>
  );
}
