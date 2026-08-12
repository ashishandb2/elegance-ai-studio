import { StoryFormData } from "@/types/form";

export function buildUserPrompt(data: StoryFormData) {
  return `
Video Information

Idea:
${data.idea}

Duration:
${data.duration}

Style:
${data.style}

Audience:
${data.audience}
`;
}