import Link from "next/link";
import { Flame } from "lucide-react";

import { Button } from "@/components/ui/button";

export function TopNav() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
      <Link href="/" className="flex items-center gap-2 text-sm font-semibold">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Flame className="h-4 w-4" aria-hidden="true" />
        </span>
        Ember
      </Link>
      <nav className="flex items-center gap-2">
        <Button asChild variant="ghost" size="sm">
          <Link href="/sign-in">Sign in</Link>
        </Button>
        <Button asChild size="sm">
          <Link href="/embers/new">Light an Ember</Link>
        </Button>
      </nav>
    </header>
  );
}
