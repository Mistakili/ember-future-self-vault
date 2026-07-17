import { VaultDashboard } from "@/components/ember/vault-dashboard";
import { PageHeader } from "@/components/layout/page-header";

export default function DashboardPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="The Vault"
        title="Your Embers are waiting."
        description="A quiet room for the promises, fears, and beginnings you chose not to lose."
      />
      <VaultDashboard />
    </div>
  );
}
