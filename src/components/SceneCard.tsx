import { useNavigate } from 'react-router-dom';
import { Scene } from '../data/scenes';

interface SceneCardProps {
  scene: Scene;
}

export function SceneCard({ scene }: SceneCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/scene/${scene.id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="group relative bg-white rounded-3xl shadow-lg overflow-hidden cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:-translate-y-2"
    >
      <div className="relative h-48 md:h-56 lg:h-64 overflow-hidden">
        <img
          src={scene.image}
          alt={scene.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white text-xl md:text-2xl font-bold drop-shadow-lg">{scene.name}</h3>
          <p className="text-white/80 text-sm md:text-base">{scene.nameEn}</p>
        </div>
      </div>
      <div className="p-4 md:p-5">
        <p className="text-gray-600 text-sm md:text-base line-clamp-2">{scene.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-primary-500 font-medium text-sm flex items-center gap-1">
            观看视频
          </span>
          <span className="text-yellow-500 text-lg animate-bounce">▶</span>
        </div>
      </div>
      <div className="absolute top-3 right-3 bg-primary-500 text-white text-xs px-3 py-1 rounded-full">
        {scene.videos.length} 个视频
      </div>
    </div>
  );
}
