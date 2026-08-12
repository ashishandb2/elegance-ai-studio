export type VideoStyle =
  | "cartoon"
  | "cinematic"
  | "realistic"
  | "anime";

export type Audience =
  | "instagram"
  | "youtube"
  | "linkedin";
import { z } from "zod";
import { StorySchema, SceneSchema } from "@/validators/storySchema";

export type Story = z.infer<typeof StorySchema>;

export type Scene = z.infer<typeof SceneSchema>;