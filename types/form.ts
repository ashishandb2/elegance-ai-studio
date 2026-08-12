import { Audience, VideoStyle } from "./story";

export interface StoryFormData {
  idea: string;
  duration: number;
  style: VideoStyle;
  audience: Audience;
}