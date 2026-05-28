import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { SceneGrid } from '../components/SceneGrid';
import { Footer } from '../components/Footer';
import { scenes, searchScenes } from '../data/scenes';

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredScenes = searchQuery ? searchScenes(searchQuery) : scenes;

  return (
    <div className="min-h-screen">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-block mb-4">
            <span className="text-5xl md:text-7xl animate-bounce-slow">🌟</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 bg-clip-text text-transparent">
              日常生活英语学习
            </span>
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            通过有趣的生活场景，让宝宝在玩耍中自然习得英语
          </p>
          
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:gap-4">
            {['🌅 早晨', '🍳 早餐', '🧴 洗漱', '🎮 玩耍', '🛁 洗澡', '🌙 晚安'].map((tag, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-white rounded-full shadow-md text-gray-700 text-sm md:text-base hover:shadow-lg transition-shadow duration-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-6 md:mb-8">
          <div className="flex items-center gap-2 md:gap-3">
            <span className="text-2xl md:text-3xl">📖</span>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">
              {searchQuery ? `搜索结果: "${searchQuery}"` : '学习场景'}
            </h2>
            <span className="text-sm md:text-base text-gray-500">
              ({filteredScenes.length}个场景)
            </span>
          </div>
        </div>

        <SceneGrid scenes={filteredScenes} />
      </main>

      <Footer />
    </div>
  );
}
