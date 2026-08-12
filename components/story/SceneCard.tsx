import { Scene } from "@/types/story";

type Props = {
  scene: Scene;
};

export default function SceneCard({ scene }: Props) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl font-bold">
          🎥 Scene {scene.id}
        </h3>

        <span className="rounded bg-blue-100 px-3 py-1 text-sm text-blue-700">
          {scene.duration}s
        </span>
      </div>

      <h4 className="mb-3 text-lg font-semibold">
        {scene.title}
      </h4>

      <p className="mb-4 text-gray-700">
        {scene.description}
      </p>

      <div className="space-y-3">

        <div>
          <strong>📷 Camera</strong>

          <p>{scene.camera}</p>
        </div>

        <div>
          <strong>🎙 Narration</strong>

          <p>{scene.narration}</p>
        </div>

      </div>
    </div>
  );
}