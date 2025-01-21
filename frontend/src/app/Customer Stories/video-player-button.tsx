"use client"; // Must be the first line

import { useState, useRef } from "react";
import { Play, Pause } from "lucide-react";

export function VideoPlayerButton() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="relative w-full h-full">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        src="/path-to-your-video.mp4"
        poster=""
      />
      <button
        className="absolute inset-0 flex items-center justify-center group"
        onClick={togglePlay}
      >
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm group-hover:bg-white/20 transition-colors">
          {isPlaying ? (
            <Pause className="w-8 h-8 md:w-10 md:h-10 text-white" />
          ) : (
            <Play className="w-8 h-8 md:w-10 md:h-10 text-white" />
          )}
        </div>
      </button>
    </div>
  );
}

export default VideoPlayerButton;
