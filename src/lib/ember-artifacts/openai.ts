import { buildArtifactInput, buildArtifactInstructions } from "@/lib/ember-artifacts/prompts";
import { buildArtifactJsonSchema } from "@/lib/ember-artifacts/schema";
import { buildTimeSnapshot } from "@/lib/ember-artifacts/snapshot";
import type { EmberArtifact } from "@/lib/ember-artifacts/types";
import type { EmberConversation } from "@/lib/ember-engine/types";
import { extractOutputText, type OpenAIResponseOutput } from "@/lib/openai/responses";

export async function createOpenAIArtifact(
  conversation: EmberConversation,
): Promise<EmberArtifact> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  const timeSnapshot = buildTimeSnapshot(conversation);

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-5.6",
      instructions: buildArtifactInstructions(),
      input: [
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: buildArtifactInput(conversation, timeSnapshot),
            },
          ],
        },
      ],
      text: {
        format: {
          type: "json_schema",
          ...buildArtifactJsonSchema(),
        },
      },
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`OpenAI artifact generation failed: ${response.status} ${details}`);
  }

  const body = (await response.json()) as OpenAIResponseOutput;
  const outputText = extractOutputText(body);

  if (!outputText) {
    throw new Error("OpenAI artifact generation returned no text output.");
  }

  const artifact = JSON.parse(outputText) as EmberArtifact;

  return {
    ...artifact,
    emberPromise: conversation.slots.emberPromise ?? artifact.emberPromise,
    timeSnapshot,
  };
}
