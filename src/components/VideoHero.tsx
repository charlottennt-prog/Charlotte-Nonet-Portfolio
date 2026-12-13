import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Language, MEDIA, RoutePath } from '../data/portfolioData';

interface VideoHeroProps {
  lang: Language;
  onNavigate: (path: RoutePath) => void;
}

export function VideoHero({ lang, onNavigate }: VideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [needsInteraction, setNeedsInteraction] = useState(false);

  const attemptPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setNeedsInteraction(false);
        })
        .catch(() => {
          setNeedsInteraction(true);
        });
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    attemptPlay();

    const onCanPlay = () => {
      if (video.paused) {
        attemptPlay();
      }
    };
    const onPlaying = () => setNeedsInteraction(false);

    video.addEventListener('loadeddata', onCanPlay);
    video.addEventListener('canplay', onCanPlay);
    video.addEventListener('playing', onPlaying);

    const onFirstTouch = () => {
      if (video.paused) {
        attemptPlay();
      }
    };
    window.addEventListener('pointerdown', onFirstTouch, { once: true, passive: true });

    return () => {
      video.removeEventListener('loadeddata', onCanPlay);
      video.removeEventListener('canplay', onCanPlay);
      video.removeEventListener('playing', onPlaying);
      window.removeEventListener('pointerdown', onFirstTouch);
    };
  }, [attemptPlay]);

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[580px] overflow-hidden bg-gradient-to-b from-[#DADDD6] via-[#ECEEE9] to-[#CFD5C9] flex flex-col justify-between"
    >
      {/* Always-present poster fallback under the video so the frame is never blank */}
      <img
        src={MEDIA.runwayPoster}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-contain [@media(min-aspect-ratio:4/3)]:object-cover object-center pointer-events-none select-none"
      />

      {/* Full-width 100vh Runway Video */}
      <video
        ref={videoRef}
        src={MEDIA.runwayVideo}
        poster={MEDIA.runwayPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onClick={attemptPlay}
        className="relative z-[1] w-full h-full object-contain [@media(min-aspect-ratio:4/3)]:object-cover object-center"
        aria-label="Charlotte Nonet runway editorial portfolio video"
      >
        <source src={MEDIA.runwayVideo} type="video/mp4" />
      </video>

      {/* Subtle top and bottom editorial scrims */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-off-white/65 to-transparent pointer-events-none z-[2]" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-off-white/80 via-off-white/30 to-transparent pointer-events-none z-[2]" />

      {/* Fallback Play Trigger ONLY if browser/iOS Low Power Mode blocks autoplay */}
      {needsInteraction && (
        <button
          type="button"
          onClick={attemptPlay}
          className="absolute left-1/2 bottom-10 -translate-x-1/2 z-20 inline-flex items-center gap-2 rounded-full bg-off-white/90 border border-chocolate/30 px-4 py-2 font-label text-label-sm uppercase text-chocolate hover:bg-dusty-pink transition-colors cursor-pointer"
          aria-label={lang === 'fr' ? 'Lire la vidéo' : 'Play video'}
        >
          <Play className="w-3.5 h-3.5 fill-chocolate" aria-hidden="true" />
          <span>{lang === 'fr' ? 'Lire la vidéo' : 'Play video'}</span>
        </button>
      )}

      {/* Subtle enter portfolio trigger */}
      <div className="absolute inset-x-0 bottom-0 z-10 max-w-7xl w-full mx-auto px-6 md:px-12 pb-8 md:pb-10 flex items-end justify-end pointer-events-none">
        <button
          type="button"
          onClick={() => onNavigate('/work')}
          className="pointer-events-auto group inline-flex flex-col items-end gap-1 text-chocolate hover:text-deep-black transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-chocolate focus-visible:outline-offset-4"
          aria-label={lang === 'fr' ? 'Découvrir Selected Work' : 'Enter Selected Work'}
        >
          <span className="font-label text-label-sm uppercase tracking-[0.2em]">
            {lang === 'fr' ? 'PORTFOLIO' : 'PORTFOLIO'}
          </span>
          <span className="inline-flex items-center gap-1.5 font-script text-headline-sm leading-none">
            <span>{lang === 'fr' ? 'découvrir' : 'explore'}</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </button>
      </div>
    </section>
  );
}
