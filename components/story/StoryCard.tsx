import { Story } from "@/types/story";
import SceneCard from "./SceneCard";

type Props = {
  story: Story;
};

export default function StoryCard({ story }: Props) {
  return (
    <section className="mt-10 space-y-8">

      <div className="rounded-xl bg-white p-8 shadow">

        <h2 className="text-3xl font-bold">
          🎬 {story.title}
        </h2>

        <p className="mt-4 text-gray-700">
          {story.summary}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">

          <div className="rounded bg-blue-100 px-4 py-2">
            <strong>Style:</strong> {story.style}
          </div>

          <div className="rounded bg-green-100 px-4 py-2">
            <strong>Audience:</strong> {story.audience}
          </div>

          <div className="rounded bg-purple-100 px-4 py-2">
            <strong>Duration:</strong> {story.totalDuration}s
          </div>

        </div>

      </div>

      <div className="space-y-6">
        {story.scenes.map((scene) => (
          <SceneCard
            key={scene.id}
            scene={scene}
          />
        ))}
      </div>

    </section>
  );
}