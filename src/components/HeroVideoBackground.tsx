import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

interface HeroVideoBackgroundProps {
  posterUrl?: string;
  videoSrc?: string;
  maxDurationSeconds?: number;
}

export const HeroVideoBackground: React.FC<HeroVideoBackgroundProps> = ({
  posterUrl = '/videos/dubai-poster.jpg',
  videoSrc = '/videos/dubai-skyline-1080p.mp4',
  maxDurationSeconds,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Guarantee browser autoplay by setting defaultMuted and muted explicitly on DOM element
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    setIsMuted(true);

    const tryPlay = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    };

    tryPlay();

    // In case the browser requires user touch/interaction
    const handleFirstInteraction = () => {
      if (video.paused) {
        tryPlay();
      }
    };

    window.addEventListener('click', handleFirstInteraction, { once: true });
    window.addEventListener('touchstart', handleFirstInteraction, { once: true });
    window.addEventListener('scroll', handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      window.removeEventListener('scroll', handleFirstInteraction);
    };
  }, [videoSrc]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    const time = video.currentTime;
    setCurrentTime(time);

    // Only manually loop if maxDurationSeconds is explicitly provided
    if (maxDurationSeconds && time >= maxDurationSeconds) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#0D0D11]">
      {/* Video Element with Crystal Clear Clarity */}
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterUrl}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={(e) => {
          const vid = e.currentTarget;
          if (vid.duration && !isNaN(vid.duration)) {
            setDuration(maxDurationSeconds ? Math.min(vid.duration, maxDurationSeconds) : vid.duration);
          }
        }}
        onDurationChange={(e) => {
          const vid = e.currentTarget;
          if (vid.duration && !isNaN(vid.duration)) {
            setDuration(maxDurationSeconds ? Math.min(vid.duration, maxDurationSeconds) : vid.duration);
          }
        }}
        className="w-full h-full object-cover object-center filter brightness-[0.78] contrast-[1.06] saturate-[1.12] transition-opacity duration-1000"
      />

      {/* Ultra-Clean Cinematic Vignette & Readability Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-[#18181B]/40 to-black/35 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,10,14,0.65)_100%)] pointer-events-none" />

      {/* Floating Video Controls Pill in Hero */}
      <div className="absolute bottom-6 right-6 z-20 hidden sm:flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-[#18181B]/75 border border-[#C5A880]/30 backdrop-blur-md text-white text-xs shadow-xl transition hover:bg-[#18181B]/95">
        <div className="flex items-center gap-1.5 text-[#C5A880] font-semibold text-[11px] uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Dubai Aerial 4K</span>
        </div>

        <span className="w-px h-3.5 bg-white/20" />

        <div className="text-[10px] text-zinc-300 font-mono">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>

        <button
          type="button"
          onClick={togglePlay}
          className="p-1 rounded-full hover:bg-white/10 text-zinc-200 hover:text-white transition cursor-pointer"
          title={isPlaying ? 'Pause Aerial Video' : 'Play Aerial Video'}
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
        </button>

        <button
          type="button"
          onClick={toggleMute}
          className="p-1 rounded-full hover:bg-white/10 text-zinc-200 hover:text-white transition cursor-pointer"
          title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-zinc-400" /> : <Volume2 className="w-3.5 h-3.5 text-[#C5A880]" />}
        </button>
      </div>
    </div>
  );
};
