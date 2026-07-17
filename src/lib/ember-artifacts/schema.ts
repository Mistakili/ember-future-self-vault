export function buildArtifactJsonSchema() {
  return {
    name: "ember_artifact",
    strict: true,
    schema: {
      type: "object",
      additionalProperties: false,
      properties: {
        title: { type: "string" },
        spark: { type: "string" },
        letter: { type: "string" },
        emberPromise: { type: "string" },
        timeSnapshot: {
          type: "object",
          additionalProperties: false,
          properties: {
            writtenAt: { type: "string" },
            localDate: { type: "string" },
            timeLabel: { type: "string" },
            theme: { type: ["string", "null"] },
            workingOn: { type: ["string", "null"] },
            feeling: { type: ["string", "null"] },
            selfDescription: { type: ["string", "null"] },
            capturedFrom: {
              type: "array",
              items: { type: "string", enum: ["conversation", "system_time"] },
            },
          },
          required: [
            "writtenAt",
            "localDate",
            "timeLabel",
            "theme",
            "workingOn",
            "feeling",
            "selfDescription",
            "capturedFrom",
          ],
        },
        memoryKeywords: {
          type: "array",
          minItems: 5,
          maxItems: 12,
          items: { type: "string" },
        },
      },
      required: [
        "title",
        "spark",
        "letter",
        "emberPromise",
        "timeSnapshot",
        "memoryKeywords",
      ],
    },
  };
}
