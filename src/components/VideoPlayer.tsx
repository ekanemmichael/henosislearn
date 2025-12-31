import React, { useState, useEffect } from 'react';
import { Play, ExternalLink, AlertCircle } from 'lucide-react';

interface VideoPlayerProps {
  videoId: string;
  title: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoId, title }) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    // Reset states when videoId changes
    setHasError(false);
    setIsLoading(true);
    setRetryCount(0);
  }, [videoId]);

  const openInYouTube = () => {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank', 'noopener,noreferrer');
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
    setHasError(false);
  };

  const handleIframeError = () => {
    setIsLoading(false);
    if (retryCount < 2) {
      // Try to reload the iframe
      setRetryCount(prev => prev + 1);
      setIsLoading(true);
      setTimeout(() => {
        setHasError(false);
      }, 1000);
    } else {
      setHasError(true);
    }
  };

  const retryVideo = () => {
    setHasError(false);
    setIsLoading(true);
    setRetryCount(0);
  };

  if (hasError || !videoId) {
    return (
      <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center border border-gray-700">
        <div className="text-center p-8">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Video Temporarily Unavailable</h3>
          <p className="text-gray-400 mb-6 text-sm">
            This video cannot be embedded right now, but you can watch it directly on YouTube.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={openInYouTube}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-colors flex items-center gap-2 justify-center"
            >
              <ExternalLink className="w-4 h-4" />
              Watch on YouTube
            </button>
            <button
              onClick={retryVideo}
              className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition-colors flex items-center gap-2 justify-center"
            >
              <Play className="w-4 h-4" />
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-video bg-black rounded-lg overflow-hidden relative">
      {isLoading && (
        <div className="absolute inset-0 bg-gray-800 flex items-center justify-center z-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
            <p className="text-gray-400">Loading video...</p>
          </div>
        </div>
      )}
      
      <iframe
        key={`${videoId}-${retryCount}`}
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=0&controls=1&modestbranding=1&rel=0&showinfo=0&fs=1&cc_load_policy=0&iv_load_policy=3&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}&wmode=transparent`}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
        allowFullScreen
        onLoad={handleIframeLoad}
        onError={handleIframeError}
        className="w-full h-full bg-black"
        loading="lazy"
      />
      
      {/* Fallback button - always available */}
      <div className="absolute top-4 right-4 z-20">
        <button
          onClick={openInYouTube}
          className="bg-black/70 hover:bg-black/90 text-white p-2 rounded-lg transition-colors backdrop-blur-sm"
          title="Open in YouTube"
        >
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default VideoPlayer;