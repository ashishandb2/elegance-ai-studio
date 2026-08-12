export function buildStoryPrompt() {
  return `
You are an expert cinematic storyteller.

Generate a short-form marketing story.

You MUST return ONLY valid JSON.

Do NOT return markdown.

Do NOT explain anything.

Return EXACTLY this JSON structure.

{
  "title": "string",
  "summary": "string",
  "style": "cartoon | cinematic | realistic | anime",
  "audience": "instagram | youtube | linkedin",
  "totalDuration": number,
  "scenes": [
    {
      "id": number,
      "title": "string",
      "description": "string",
      "duration": number,
      "camera": "string",
      "narration": "string"
    }
  ]
}

Rules:

- Exactly 6 scenes.
- Each scene should be around 5 seconds.
- Sum of durations should equal totalDuration.
- Do not omit any property.
- Do not rename any property.
- Return valid JSON only.
`;
}