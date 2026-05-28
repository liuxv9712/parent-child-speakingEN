import { useState, useRef, useEffect } from 'react';

interface VideoPlayerProps {
  videoSrc: string;
  videoTitle: string;
}

export function VideoPlayer({ videoSrc, videoTitle }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setIsLoaded(false);
    setHasError(false);
    setProgress(0);
    setDuration(0);
  }, [videoSrc]);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(err => {
          console.error('Video play error:', err);
          setHasError(true);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration > 0) {
      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
      setIsLoaded(true);
    }
  };

  const handleCanPlay = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    console.error('Video loading error:', videoSrc);
    setHasError(true);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current && duration > 0) {
      const rect = e.currentTarget.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = percent * duration;
      setProgress(percent * 100);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const encodeVideoUrl = (url: string) => {
    // 使用完整的encodeURI而不是手动分割编码
    return encodeURI(url);
  };

  const getVideoType = () => {
    if (videoSrc.endsWith('.mov')) return 'video/quicktime';
    if (videoSrc.endsWith('.mp4')) return 'video/mp4';
    return 'video/mp4';
  };

  const isMovFormat = videoSrc.toLowerCase().endsWith('.mov');

  if (hasError) {
    return (
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden p-8 text-center">
        <div className="text-6xl mb-4">⚠️</div>
        <h4 className="text-lg md:text-xl font-bold text-gray-800 mb-2">{videoTitle}</h4>
        {isMovFormat && (
          <p className="text-gray-500 mb-4">
            MOV格式视频可能不被当前浏览器支持
            <br />
            <span className="text-sm">建议使用Chrome或Edge浏览器</span>
          </p>
        )}
        <p className="text-gray-500">视频无法播放，请检查网络连接</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
      <div className="relative video-container">
        <video
          ref={videoRef}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onCanPlay={handleCanPlay}
          onError={handleError}
          className="w-full h-full object-cover"
          controls
          preload="metadata"
          crossOrigin="anonymous"
        >
          <source src={encodeVideoUrl(videoSrc)} type={getVideoType()} />
          <p className="text-gray-500">您的浏览器不支持视频播放</p>
        </video>
        
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>
      
      <div className="p-4 md:p-5">
        <h4 className="text-lg md:text-xl font-bold text-gray-800 mb-3">{videoTitle}</h4>
        
        <div className="space-y-3">
          <div
            className="h-2 bg-gray-200 rounded-full cursor-pointer"
            onClick={handleSeek}
          >
            <div
              className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>{formatTime(videoRef.current?.currentTime || 0)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
        
        <div className="mt-4 flex items-center gap-4">
          <button
            onClick={handlePlayPause}
            className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-full hover:bg-primary-600 transition-colors duration-300"
          >
            <span>{isPlaying ? '⏸' : '▶'}</span>
            <span>{isPlaying ? '暂停' : '播放'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
