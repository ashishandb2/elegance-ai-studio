export const VIDEO_STYLES = [
  "cartoon",
  "cinematic",
  "realistic",
  "anime",
] as const;

export const AUDIENCES = [
  "instagram",
  "youtube",
  "linkedin",
] as const;

export type VideoStyle = typeof VIDEO_STYLES[number];

export type Audience = typeof AUDIENCES[number];