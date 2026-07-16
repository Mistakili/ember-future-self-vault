import { CalendarDays } from "lucide-react";

import { Input } from "@/components/ui/input";

export function UnlockDatePicker() {
  return (
    <label className="grid gap-2 text-sm font-medium">
      Unlock date
      <span className="relative">
        <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="pl-9" type="date" disabled />
      </span>
    </label>
  );
}
