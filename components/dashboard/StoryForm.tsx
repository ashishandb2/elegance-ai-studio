"use client";

import { useState } from "react";
import { StoryFormData } from "@/types/form";
import type { VideoStyle, Audience } from "@/types/enums";

type Props = {
  loading: boolean;
  generateStory: (data: StoryFormData) => void;
};

export default function StoryForm({
  loading,
  generateStory,
}: Props) {
  const [idea, setIdea] = useState("");
  const [duration, setDuration] = useState(30);
  const [style, setStyle] = useState<VideoStyle>("cartoon");
  const [audience, setAudience] = useState<Audience>("instagram");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    generateStory({
      idea,
      duration,
      style,
      audience,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg bg-white p-6 shadow"
    >
      <h2 className="mb-6 text-2xl font-semibold">
        Create Story
      </h2>

      <div className="space-y-5">

        <input
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          className="w-full rounded border p-3"
          placeholder="Enter your business idea..."
        />

        <select
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          className="w-full rounded border p-3"
        >
          <option value={30}>30 Seconds</option>
          <option value={60}>60 Seconds</option>
        </select>

        <select
          value={style}
          onChange={(e) => setStyle(e.target.value as VideoStyle)}
          className="w-full rounded border p-3"
        >
          <option value="cartoon">Cartoon</option>
          <option value="cinematic">Cinematic</option>
          <option value="realistic">Realistic</option>
          <option value="anime">Anime</option>
        </select>

        <select
          value={audience}
          onChange={(e) => setAudience(e.target.value as Audience)}
          className="w-full rounded border p-3"
        >
          <option value="instagram">Instagram</option>
          <option value="youtube">YouTube</option>
          <option value="linkedin">LinkedIn</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-blue-600 p-3 text-white"
        >
          {loading ? "Generating..." : "🚀 Generate Story"}
        </button>

      </div>
    </form>
  );
}