"use client";

import { useState } from "react";
import { Story } from "@/types/story";
import { StoryFormData } from "@/types/form";

export function useStory() {
  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateStory(data: StoryFormData) {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/story", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.message);
      }

      setStory(result.data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  }

  return {
    story,
    loading,
    error,
    generateStory,
  };
}