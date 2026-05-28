import { useParams, useNavigate } from 'react-router-dom';
import { VideoPlayer } from '../components/VideoPlayer';
import { DialogueSection } from '../components/DialogueSection';
import { Footer } from '../components/Footer';
import { getSceneById, scenes } from '../data/scenes';
import { getDialoguesBySceneId } from '../data/dialogues';

export function ScenePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const scene = getSceneById(id || '');
  const sceneDialogues = getDialoguesBySceneId(id || '');

  if (!scene) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-gray-600 mb-2">场景未找到</h2>
          <button
            onClick={() => navigate('/')}
            className="mt-4 px-6 py-2 bg-primary-500 text-white rounded-full hover:bg-primary-600 transition-colors"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  const relatedScenes = scenes.filter(s => s.id !== scene.id);

  const getVideoTitle = (videoPath: string) => {
    const fileName = videoPath.split('/').pop() || '';
    return fileName.replace(/\.[^.]+$/, '').replace(/[\d.]/g, '').trim() || '英文儿歌';
  };

  return (
    <div className="min-h-screen">
      <nav className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-16 md:h-20">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-primary-100 transition-colors"
            >
              <span className="text-xl">←</span>
              <span className="hidden sm:inline">返回</span>
            </button>
            <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
              亲子英语乐园
            </span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <button
              onClick={() => navigate('/')}
              className="text-gray-400 hover:text-primary-500 transition-colors"
            >
              🏠
            </button>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600">{scene.name}</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-8">
          <div className="relative h-64 md:h-96 overflow-hidden">
            <img
              src={scene.image}
              alt={scene.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 drop-shadow-lg">
                {scene.name}
              </h1>
              <p className="text-white/90 text-lg md:text-xl">{scene.nameEn}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-4 md:p-6 mb-8">
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">{scene.description}</p>
        </div>

        {sceneDialogues && (
          <DialogueSection dialogues={sceneDialogues.dialogues} />
        )}

        <div className="mb-8">
          <div className="flex items-center gap-2 md:gap-3 mb-4">
            <span className="text-2xl md:text-3xl">🎵</span>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">相关视频</h2>
          </div>
          
          <div className="space-y-4 md:space-y-6">
            {scene.videos.map((video, index) => (
              <VideoPlayer
                key={index}
                videoSrc={video}
                videoTitle={`视频 ${index + 1}: ${getVideoTitle(video)}`}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 md:gap-3 mb-4">
            <span className="text-2xl md:text-3xl">📚</span>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">其他学习场景</h2>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
            {relatedScenes.slice(0, 6).map((relatedScene) => (
              <div
                key={relatedScene.id}
                onClick={() => navigate(`/scene/${relatedScene.id}`)}
                className="flex-shrink-0 w-36 md:w-44 bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-300"
              >
                <div className="h-24 md:h-28 overflow-hidden">
                  <img
                    src={relatedScene.image}
                    alt={relatedScene.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 text-center">
                  <h3 className="font-bold text-gray-800 text-sm">{relatedScene.name}</h3>
                  <p className="text-gray-500 text-xs">{relatedScene.nameEn}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
