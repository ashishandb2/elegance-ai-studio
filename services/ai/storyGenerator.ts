// import { openai } from "@/lib/openai";

// import { StoryFormData } from "@/types/form";
// import { buildStoryPrompt } from "@/prompts/story/system";
// import { buildUserPrompt } from "@/prompts/story/user";

// export async function generateStory(data: StoryFormData) {
//   const response = await openai.responses.create({
//     model: "gpt-5",
//     input: [
//       {
//         role: "system",
//        content: buildStoryPrompt(),
//       },
//        {
//     role: "user",
//     content: buildUserPrompt(data),
//   },
//     ],
//   });

//   return response.output_text;
// }


import { generateStoryWithGemini } from "./providers/geminiProvider";
import { StoryFormData } from "@/types/form";

export async function generateStory(
  data: StoryFormData
) {
  return await generateStoryWithGemini(data);
}