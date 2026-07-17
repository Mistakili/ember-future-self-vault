import { buildTurnJsonSchema } from "@/lib/ember-engine/schema";
import type { EmberConversation, EngineDecision } from "@/lib/ember-engine/types";
import { buildTurnInput, buildTurnInstructions } from "@/lib/ember-engine/prompts";

type OpenAIResponseOutput = {
  output_text?: string;
  output?: Array<{
    content?: Array<{
      text?: string;
      type?: string;
    }>;
  }>;
};

function extractOutputText(response: OpenAIResponseOutput) {
  if (response.output_text) return response.output_text;

  return (
    response.output
      ?.flatMap((item) => item.content ?? [])
      .map((content) => content.text)
      .filter(Boolean)
      .join("\n") ?? ""
  );
}

export async function createOpenAITurn(
  conversation: EmberConversation,
  userMessage: string,
): Promise<EngineDecision> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-5.6",
      instructions: buildTurnInstructions(conversation),
      input: [
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: buildTurnInput(conversation, userMessage),
            },
          ],
        },
      ],
      text: {
        format: {
          type: "json_schema",
          ...buildTurnJsonSchema(conversation.state),
        },
      },
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`OpenAI turn failed: ${response.status} ${details}`);
  }

  const body = (await response.json()) as OpenAIResponseOutput;
  const outputText = extractOutputText(body);

  if (!outputText) {
    throw new Error("OpenAI turn returned no text output.");
  }

  return JSON.parse(outputText) as EngineDecision;
}
