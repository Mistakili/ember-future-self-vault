import Link from "next/link";

import { CenteredPanel } from "@/components/layout/centered-panel";
import { PageHeader } from "@/components/layout/page-header";
import { SoftCard } from "@/components/layout/soft-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignUpPage() {
  return (
    <CenteredPanel className="max-w-xl justify-center">
      <div className="space-y-8">
        <PageHeader
          eyebrow="Begin"
          title="Create your vault."
          description="Supabase Auth UI behavior will be implemented later."
        />
        <SoftCard className="space-y-4">
          <Input placeholder="Name" disabled />
          <Input placeholder="Email" type="email" disabled />
          <Input placeholder="Password" type="password" disabled />
          <Button className="w-full" disabled>
            Create account
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link className="font-medium text-foreground" href="/sign-in">
              Sign in
            </Link>
          </p>
        </SoftCard>
      </div>
    </CenteredPanel>
  );
}
