import { SceneCard } from './SceneCard';
import { Scene } from '../data/scenes';

interface SceneGridProps {
  scenes: Scene[];
}

export function SceneGrid({ scenes }: SceneGridProps) {
  if (scenes.length === 0) {
    return (
      <div className="text-center py-16 md:py-24">
        <div className="text-6xl md:text-8xl mb-6">🔍</div>
        <h3 className="text-xl md:text-2xl font-bold text-gray-600 mb-2">没有找到相关场景</h3>
        <p className="text-gray-400">试试其他关键词吧！</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
      {scenes.map((scene, index) => (
        <div
          key={scene.id}
          className="animate-float"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <SceneCard scene={scene} />
        </div>
      ))}
    </div>
  );
}
