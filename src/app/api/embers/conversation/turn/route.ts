import { NextResponse } from "next/server";

import { buildFallbackDecision } from "@/lib/ember-engine/fallback";
import { createOpenAITurn } from "@/lib/ember-engine/openai";
import { applyDecision } from "@/lib/ember-engine/state-machine";
import type { EmberConversation } from "@/lib/ember-engine/types";

type TurnRequest = {
  conversation: EmberConversation;
  message: string;
};

export async function POST(request: Request) {
  const payload = (await request.json()) as TurnRequest;

  if (!payload.conversation || !payload.message?.trim()) {
    return NextResponse.json({ error: "Missing conversation or message." }, { status: 400 });
  }

  let decisionSource: "openai" | "fallback" = "openai";
  let decision;

  try {
    decision = await createOpenAITurn(payload.conversation, payload.message.trim());
  } catch {
    decisionSource = "fallback";
    decision = buildFallbackDecision(payload.conversation, payload.message.trim());
  }

  const conversation = applyDecision(payload.conversation, payload.message.trim(), decision);

  return NextResponse.json({
    conversation,
    decision,
    decisionSource,
  });
}
