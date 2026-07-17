import { NextResponse } from "next/server";

import { buildFallbackArtifact } from "@/lib/ember-artifacts/fallback";
import { createOpenAIArtifact } from "@/lib/ember-artifacts/openai";
import type { EmberConversation } from "@/lib/ember-engine/types";

type GenerateArtifactRequest = {
  conversation: EmberConversation;
};

export async function POST(request: Request) {
  const payload = (await request.json()) as GenerateArtifactRequest;

  if (!payload.conversation) {
    return NextResponse.json({ error: "Missing conversation." }, { status: 400 });
  }

  if (payload.conversation.state !== "readiness_check") {
    return NextResponse.json(
      { error: "Conversation is not ready for artifact generation." },
      { status: 409 },
    );
  }

  let source: "openai" | "fallback" = "openai";
  let artifact;

  try {
    artifact = await createOpenAIArtifact(payload.conversation);
  } catch {
    source = "fallback";
    artifact = buildFallbackArtifact(payload.conversation);
  }

  return NextResponse.json({
    artifact,
    source,
  });
}
