import { z } from "zod";

export const SceneSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  duration: z.number(),
  camera: z.string(),
  narration: z.string(),
});

export const StorySchema = z.object({
  title: z.string(),
  summary: z.string(),
  totalDuration: z.number(),
  style: z.enum([
    "cartoon",
    "cinematic",
    "realistic",
    "anime",
  ]),
  audience: z.enum([
    "instagram",
    "youtube",
    "linkedin",
  ]),
  scenes: z.array(SceneSchema),
});

export type Story = z.infer<typeof StorySchema>;