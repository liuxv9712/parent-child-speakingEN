export function Footer() {
  return (
    <footer className="bg-white/80 backdrop-blur-md mt-12 md:mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">👨‍👩‍👧</span>
            <div>
              <h3 className="text-lg md:text-xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
                亲子英语乐园
              </h3>
              <p className="text-sm text-gray-500">和宝宝一起快乐学英语</p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <span className="text-sm text-gray-600">📚 趣味英语学习</span>
            <span className="text-sm text-gray-600">🎵 英文儿歌</span>
            <span className="text-sm text-gray-600">🎨 亲子互动</span>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-400">© 2024 亲子英语乐园 | 让学习变得更有趣</p>
        </div>
      </div>
    </footer>
  );
}
