import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function Composer() {
  return (
    <div className="grid gap-3">
      <Textarea placeholder="Business logic is coming next." disabled />
      <div className="flex justify-end">
        <Button disabled>
          <Send className="h-4 w-4" aria-hidden="true" />
          Send
        </Button>
      </div>
    </div>
  );
}
