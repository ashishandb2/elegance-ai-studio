import { gemini } from "@/lib/gemini";
import { buildStoryPrompt } from "@/prompts/story/system";
import { buildUserPrompt } from "@/prompts/story/user";
import { StoryFormData } from "@/types/form";
import { StorySchema } from "@/validators/storySchema";

export async function generateStoryWithGemini(
  data: StoryFormData
) {
  const prompt = `
${buildStoryPrompt()}

${buildUserPrompt(data)}
`;

  const response = await gemini.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt,
  });

const text = response.text;

if (!text) {
  throw new Error("Gemini returned an empty response.");
}

const story = StorySchema.parse(
    JSON.parse(text)
);

return story;
}