"use client";

// import StoryCard from "../story/StoryCard";
import StoryCard from "@/components/story/StoryCard";
import StoryForm from "./StoryForm";
import { useStory } from "@/hooks/useStory";

export default function Dashboard() {
  const {
    story,
    loading,
    error,
    generateStory,
  } = useStory();

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-4xl font-bold">
          🎬 EleganceAI Studio
        </h1>

        <p className="mb-8 text-gray-600">
          Transform ideas into AI-generated video stories.
        </p>

        <StoryForm
          loading={loading}
          generateStory={generateStory}
        />

        {error && (
          <p className="mt-6 text-red-600">
            {error}
          </p>
        )}

        {story && (
         <StoryCard story={story} />
        )}
      </div>
    </main>
  );
}