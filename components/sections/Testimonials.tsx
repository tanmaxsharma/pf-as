"use client";

import Image from "next/image";
import { useRef, useState, useEffect, useCallback } from "react";

const testimonials = [
  { id: 1, thumbnail: "/testmon.png", video: "/testmon.mp4", name: "Sarah & Friends", label: "Testimonial" },
  { id: 2, thumbnail: "/testmon.png", video: "/testmon.mp4", name: "Alex M.", label: "Testimonial" },
  { id: 3, thumbnail: "/testmon.png", video: "/testmon.mp4", name: "Jordan K.", label: "Testimonial" },
  { id: 4, thumbnail: "/testmon.png", video: "/testmon.mp4", name: "Emily R.", label: "Testimonial" },
  { id: 5, thumbnail: "/testmon.png", video: "/testmon.mp4", name: "Marcus T.", label: "Testimonial" },
  { id: 6, thumbnail: "/testmon.png", video: "/testmon.mp4", name: "Priya S.", label: "Testimonial" },
];

const items = [...testimonials, ...testimonials, ...testimonials];

/* ─────────────────────────────────────────────────────
   Inline Portrait Video Player (for each testimonial)
───────────────────────────────────────────────────── */
function TestimonialVideoCard({ item }: { item: (typeof testimonials)[0] }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false); // sound ON by default
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  /* ── Play / Pause ── */
  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (!hasStarted) setHasStarted(true);
    if (v.paused) { v.play(); setIsPlaying(true); }
    else          { v.pause(); setIsPlaying(false); }
  }, [hasStarted]);

  /* ── Mute ── */
  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  /* ── Time update ── */
  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    setCurrentTime(v.currentTime);
    setProgress((v.currentTime / v.duration) * 100 || 0);
  };

  /* ── Seek ── */
  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const v = videoRef.current;
    const bar = progressRef.current;
    if (!v || !bar) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    v.currentTime = ratio * v.duration;
  };

  /* ── Fullscreen ── */
  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) el.requestFullscreen();
    else document.exitFullscreen();
  };

  useEffect(() => {
    const onFs = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  /* ── Auto-hide controls ── */
  const resetHideTimer = useCallback(() => {
    setShowControls(true);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 2500);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) setShowControls(true);
  }, [isPlaying]);

  /* ── Format mm:ss ── */
  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    return `${m}:${Math.floor(s % 60).toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col gap-3 cursor-pointer group/card">

      {/* ── Card container — portrait 9/16 ── */}
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden rounded-2xl bg-[var(--dark-section)] shadow-lg transition-all duration-300 group-hover/card:shadow-2xl group-hover/card:-translate-y-1"
        style={{ aspectRatio: "9/16" }}
        onMouseMove={hasStarted ? resetHideTimer : undefined}
        onMouseLeave={() => { if (isPlaying) setShowControls(false); }}
      >
        {/* Thumbnail */}
        <Image
          src={item.thumbnail}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover/card:scale-105"
          style={{ opacity: hasStarted ? 0 : 1, transition: "opacity 0.4s ease" }}
        />

        {/* Video — sound ON (no muted attr) */}
        <video
          ref={videoRef}
          src={item.video}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: hasStarted ? 1 : 0, transition: "opacity 0.4s ease" }}
          preload="metadata"
          playsInline
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={() => { if (videoRef.current) setDuration(videoRef.current.duration); }}
          onEnded={() => { setIsPlaying(false); setHasStarted(false); setProgress(0); setCurrentTime(0); }}
        />

        {/* Badge — hidden after video starts */}
        {!hasStarted && (
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-white/90 backdrop-blur-md rounded-full py-1 pr-3 pl-2 font-[var(--font-primary)] text-xs font-semibold text-[var(--dark)] tracking-wide uppercase shadow-md">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-2.5 h-2.5">
              <path d="M8 5v14l11-7z" />
            </svg>
            {item.label}
          </div>
        )}

        {/* ── Big glowing play button — before video starts ── */}
        {!hasStarted && (
          <>
            <style>{`
              @keyframes vt-ring1 {
                0%   { transform: scale(1);   opacity: 0.55; }
                100% { transform: scale(2.2); opacity: 0; }
              }
              @keyframes vt-ring2 {
                0%   { transform: scale(1);   opacity: 0.35; }
                100% { transform: scale(2.8); opacity: 0; }
              }
              @keyframes vt-btn-pulse {
                0%, 100% { box-shadow: 0 0 0 0 rgba(234,88,12,0.6), 0 0 18px 4px rgba(234,88,12,0.3); }
                50%       { box-shadow: 0 0 0 10px rgba(234,88,12,0), 0 0 28px 8px rgba(234,88,12,0.15); }
              }
            `}</style>

            <button
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center w-full h-full z-10 group/play"
              aria-label="Play video"
            >
              <div className="absolute inset-0 bg-black/20 group-hover/play:bg-black/40 transition-colors duration-300" />

              <div className="relative flex items-center justify-center">
                {/* Ring 1 */}
                <span className="absolute rounded-full bg-orange-500"
                  style={{ width: 56, height: 56, animation: "vt-ring1 1.8s ease-out infinite" }} />
                {/* Ring 2 */}
                <span className="absolute rounded-full bg-orange-500"
                  style={{ width: 56, height: 56, animation: "vt-ring2 1.8s ease-out infinite 0.6s" }} />
                {/* Button */}
                <div
                  className="relative w-14 h-14 rounded-full bg-orange-600 flex items-center justify-center text-white group-hover/play:scale-110 transition-transform duration-300"
                  style={{ animation: "vt-btn-pulse 2s ease-in-out infinite" }}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 ml-0.5">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </button>
          </>
        )}

        {/* ── Controls — after video starts ── */}
        {hasStarted && (
          <>
            {/* Click overlay — play/pause */}
            <div className="absolute inset-0 z-10 cursor-pointer" onClick={togglePlay} />

            {/* Paused centre icon */}
            <div
              className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
              style={{ opacity: showControls && !isPlaying ? 1 : 0, transition: "opacity 0.2s ease" }}
            >
              <div className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 ml-0.5">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            {/* Bottom controls bar */}
            <div
              className="absolute bottom-0 left-0 right-0 z-20 flex flex-col gap-2 px-3 pb-3 pt-10"
              style={{
                background: "linear-gradient(to top, rgba(0,0,0,0.82) 0%, transparent 100%)",
                opacity: showControls ? 1 : 0,
                transform: showControls ? "translateY(0)" : "translateY(6px)",
                transition: "opacity 0.3s ease, transform 0.3s ease",
                pointerEvents: showControls ? "auto" : "none",
              }}
            >
              {/* Progress bar */}
              <div
                ref={progressRef}
                className="relative w-full h-1 rounded-full bg-white/20 cursor-pointer group/bar"
                onClick={handleSeek}
              >
                <div
                  className="absolute left-0 top-0 h-full rounded-full bg-orange-500"
                  style={{ width: `${progress}%`, transition: "width 0.1s linear" }}
                />
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-md opacity-0 group-hover/bar:opacity-100 transition-opacity -ml-1.5"
                  style={{ left: `${progress}%` }}
                />
              </div>

              {/* Buttons row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {/* Play/Pause */}
                  <button
                    onClick={(e) => { e.stopPropagation(); togglePlay(); }}
                    className="w-7 h-7 flex items-center justify-center text-white hover:text-orange-400 transition-colors"
                  >
                    {isPlaying ? (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 ml-0.5">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </button>

                  {/* Mute/Unmute */}
                  <button
                    onClick={toggleMute}
                    className="w-7 h-7 flex items-center justify-center text-white hover:text-orange-400 transition-colors"
                  >
                    {isMuted ? (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                      </svg>
                    )}
                  </button>

                  {/* Time */}
                  <span
                    className="text-white/65 tabular-nums"
                    style={{ fontFamily: "var(--font-primary)", fontSize: "10px" }}
                  >
                    {fmt(currentTime)} / {fmt(duration)}
                  </span>
                </div>

                {/* Fullscreen */}
                <button
                  onClick={toggleFullscreen}
                  className="w-7 h-7 flex items-center justify-center text-white hover:text-orange-400 transition-colors"
                >
                  {isFullscreen ? (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Name below card */}
      <p
        className="font-semibold text-[var(--dark)] text-center tracking-tight"
        style={{ fontFamily: "var(--font-primary)", fontSize: "14px" }}
      >
        {item.name}
      </p>
    </div>
  );
}

/* ─────────────────────
   Main Section / Slider
───────────────────── */
export default function VideoTestimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(testimonials.length);
  const isScrolling = useRef(false);
  const touchStartX = useRef(0);

  const getVisibleCount = () => {
    if (typeof window === "undefined") return 4;
    return window.innerWidth < 768 ? 2 : 4;
  };

  const getCardWidth = useCallback(() => {
    const container = containerRef.current;
    if (!container) return 270;
    const visibleCount = getVisibleCount();
    const gap = 20;
    return (container.offsetWidth - gap * (visibleCount - 1)) / visibleCount;
  }, []);

  const scrollToIndex = useCallback(
    (index: number, animate = true) => {
      const track = trackRef.current;
      if (!track) return;
      const cardW = getCardWidth() + 20;
      track.style.transition = animate
        ? "transform 0.4s cubic-bezier(0.4,0,0.2,1)"
        : "none";
      track.style.transform = `translateX(-${index * cardW}px)`;
    },
    [getCardWidth]
  );

  useEffect(() => { scrollToIndex(testimonials.length, false); }, []); // eslint-disable-line

  const goNext = useCallback(() => {
    if (isScrolling.current) return;
    isScrolling.current = true;
    const next = currentIndex + 1;
    setCurrentIndex(next);
    scrollToIndex(next, true);
    if (next >= testimonials.length * 2) {
      setTimeout(() => {
        const reset = next - testimonials.length;
        setCurrentIndex(reset);
        scrollToIndex(reset, false);
        isScrolling.current = false;
      }, 420);
    } else {
      setTimeout(() => { isScrolling.current = false; }, 420);
    }
  }, [currentIndex, scrollToIndex]);

  const goPrev = useCallback(() => {
    if (isScrolling.current) return;
    isScrolling.current = true;
    const prev = currentIndex - 1;
    setCurrentIndex(prev);
    scrollToIndex(prev, true);
    if (prev < testimonials.length) {
      setTimeout(() => {
        const reset = prev + testimonials.length;
        setCurrentIndex(reset);
        scrollToIndex(reset, false);
        isScrolling.current = false;
      }, 420);
    } else {
      setTimeout(() => { isScrolling.current = false; }, 420);
    }
  }, [currentIndex, scrollToIndex]);

  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? goNext() : goPrev();
  };

  useEffect(() => {
    const onResize = () => scrollToIndex(currentIndex, false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [currentIndex, scrollToIndex]);

  return (
    <section className="bg-[var(--cream)] py-20 overflow-hidden">
      {/* Label */}
      <div className="flex items-center justify-center gap-4 font-[var(--font-primary)] text-xs font-semibold tracking-wider uppercase text-[rgba(26,16,8,0.35)] mb-4">
        <span className="block w-10 h-px bg-[rgba(26,16,8,0.2)]" />
        Client Stories
        <span className="block w-10 h-px bg-[rgba(26,16,8,0.2)]" />
      </div>

      <h2 className="text-center font-[var(--font-display)] font-bold text-[var(--dark)] tracking-tight mb-12 text-3xl md:text-4xl lg:text-5xl">
        Video Testimonials
      </h2>

      {/* Slider */}
      <div className="relative max-w-7xl mx-auto px-10 sm:px-14">

        {/* Left Arrow */}
        <button
          onClick={goPrev}
          aria-label="Previous"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-[rgba(26,16,8,0.1)] flex items-center justify-center text-[var(--dark)] shadow-lg transition-all duration-200 hover:bg-orange-600 hover:text-white hover:border-orange-600 hover:shadow-xl hover:scale-105 active:scale-95"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        {/* Track */}
        <div
          ref={containerRef}
          className="overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div ref={trackRef} className="flex gap-5 will-change-transform">
            {items.map((item, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[calc(50%-10px)] md:w-[calc(25%-15px)]"
              >
                <TestimonialVideoCard item={item} />
              </div>
            ))}
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={goNext}
          aria-label="Next"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-[rgba(26,16,8,0.1)] flex items-center justify-center text-[var(--dark)] shadow-lg transition-all duration-200 hover:bg-orange-600 hover:text-white hover:border-orange-600 hover:shadow-xl hover:scale-105 active:scale-95"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}