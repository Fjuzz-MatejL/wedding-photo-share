'use client';

import { useState, useRef, useEffect } from 'react';

interface VideoThumbnailProps {
  src: string;
  className?: string;
}

export function VideoThumbnail({ src, className = '' }: VideoThumbnailProps) {
  const [thumbnail, setThumbnail] = useState<string | null>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    if (!video || !canvas || !src) return;

    const handleLoadedMetadata = () => {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
    };

    const handleCanPlay = () => {
      setIsVideoLoaded(true);
      
      // Seek to 1 second to capture thumbnail
      if (video.currentTime < 1) {
        video.currentTime = 1;
      }
    };

    const handleSeeked = () => {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const thumb = canvas.toDataURL('image/png');
        setThumbnail(thumb);
      }
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('seeked', handleSeeked);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('seeked', handleSeeked);
    };
  }, [src]);

  return (
    <div className={`relative ${className}`}>
      <canvas ref={canvasRef} className="hidden" />
      {thumbnail ? (
        <img 
          src={thumbnail} 
          alt="Video thumbnail" 
          className="w-full h-full object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          src={src}
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
        />
      )}
    </div>
  );
}