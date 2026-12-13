import { useEffect, useRef, useState } from 'react';
import { Headphones, Pause, Play } from 'lucide-react';

interface PodcastPlayerProps {
  src: string;
  title: string;
  subtitle?: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function PodcastPlayer({ src, title, subtitle }: PodcastPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(288);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, []);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      document.querySelectorAll('audio').forEach((el) => {
        if (el !== audio && !el.paused) el.pause();
      });
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audio) {
      audio.currentTime = nextTime;
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="bg-dusty-pink/35 border border-chocolate/25 p-3.5 flex flex-col gap-2.5">
      <audio ref={audioRef} src={src} preload="metadata" />

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? `Mettre en pause ${title}` : `Écouter ${title}`}
          className="w-9 h-9 rounded-full bg-chocolate text-off-white flex items-center justify-center shrink-0 hover:bg-deep-black transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-chocolate focus-visible:outline-offset-2"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Play className="w-4 h-4 ml-0.5 fill-off-white" aria-hidden="true" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-chocolate">
            <Headphones className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="font-label text-[10px] uppercase tracking-wider truncate">
              {title}
            </span>
          </div>
          {subtitle && (
            <p className="font-body text-[11px] text-light-on-surface-variant truncate">
              {subtitle}
            </p>
          )}
        </div>

        <span className="font-label text-[10px] text-chocolate tabular-nums shrink-0">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>

      <div className="relative flex items-center">
        <div className="w-full h-1.5 bg-off-white border border-chocolate/20 overflow-hidden">
          <div
            className="h-full bg-chocolate transition-[width] duration-150"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <input
          type="range"
          min={0}
          max={duration || 288}
          step={1}
          value={currentTime}
          onChange={handleSeek}
          aria-label="Position dans l’épisode audio"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
    </div>
  );
}
