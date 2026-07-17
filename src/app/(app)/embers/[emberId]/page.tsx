import { UnlockRitual } from "@/components/ember/unlock-ritual";

type EmberDetailPageProps = {
  params: Promise<{
    emberId: string;
  }>;
};

export default async function EmberDetailPage({ params }: EmberDetailPageProps) {
  const { emberId } = await params;

  return <UnlockRitual emberId={emberId} />;
}
