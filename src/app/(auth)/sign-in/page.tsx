import Link from "next/link";

import { CenteredPanel } from "@/components/layout/centered-panel";
import { PageHeader } from "@/components/layout/page-header";
import { SoftCard } from "@/components/layout/soft-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignInPage() {
  return (
    <CenteredPanel className="max-w-xl justify-center">
      <div className="space-y-8">
        <PageHeader
          eyebrow="Welcome back"
          title="Return to your vault."
          description="Authentication wiring will be added after the scaffold."
        />
        <SoftCard className="space-y-4">
          <Input placeholder="Email" type="email" disabled />
          <Input placeholder="Password" type="password" disabled />
          <Button className="w-full" disabled>
            Sign in
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            New to Ember?{" "}
            <Link className="font-medium text-foreground" href="/sign-up">
              Create an account
            </Link>
          </p>
        </SoftCard>
      </div>
    </CenteredPanel>
  );
}
