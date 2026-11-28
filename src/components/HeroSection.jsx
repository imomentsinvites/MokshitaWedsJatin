import React, { useRef, useEffect } from "react";

export function HeroSection({ isVideoPlaying, openingFinished, onStartPlayback, onOpeningEnded }) {
  const videoRef = useRef(null);
  const assetBase = import.meta.env.BASE_URL;
  const handleHeroClick = () => {
    if (!isVideoPlaying && onStartPlayback) onStartPlayback();
  };
  useEffect(() => {
    const video = videoRef.current;
    if (video && isVideoPlaying) video.play().catch(() => {});
  }, [isVideoPlaying]);

  return (
    <section className="hero-viewport" onClick={handleHeroClick}>
      <video
        ref={videoRef}
        src={`${assetBase}assets/opening.mp4`}
        poster={`${assetBase}assets/opening-poster.jpg`}
        className="absolute inset-0 h-full w-full object-cover"
        playsInline muted preload="auto" controls={false}
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback nofullscreen"
        onContextMenu={(e) => e.preventDefault()}
        onEnded={() => { if (onOpeningEnded) onOpeningEnded(); }}
      />
      {!isVideoPlaying && (
        <div className="absolute inset-x-0 bottom-8 z-20 flex justify-center pointer-events-none">
          <div className="px-4 py-2 rounded-full bg-black/40 border border-white/30 backdrop-blur-md text-white text-xs tracking-[0.18em] uppercase animate-pulse-slow">
            Tap anywhere to open
          </div>
        </div>
      )}
      {openingFinished && (
        <button type="button" onClick={(e) => e.stopPropagation()} className="hero-scroll-hint" aria-label="Scroll to invitation">
          <span>Scroll to explore</span><span className="hero-scroll-chevron">⌄</span>
        </button>
      )}
    </section>
  );
}
