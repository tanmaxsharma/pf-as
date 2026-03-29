"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

const works = [
  {
    id: 1,
    thumbnail: "/thumbnail.avif",
    video: "Showreel-c.mp4",
    title: "Aaya Na Woh",
    client: "Deepanshi Nagar",
    category: "Music Video",
  },
  {
    id: 2,
    thumbnail: "/thumbnail.avif",
    video: "Showreel-c.mp4",
    title: "Brand Film",
    client: "Client Name",
    category: "Ad Film",
  },
  {
    id: 3,
    thumbnail: "/thumbnail.avif",
    video: "Showreel-c.mp4",
    title: "Corporate Story",
    client: "Client Name",
    category: "Corporate",
  },
  {
    id: 4,
    thumbnail: "/thumbnail.avif",
    video: "Showreel-c.mp4",
    title: "Product Launch",
    client: "Client Name",
    category: "Ad Film",
  },
  {
    id: 5,
    thumbnail: "/thumbnail.avif",
    video: "Showreel-c.mp4",
    title: "Event Coverage",
    client: "Client Name",
    category: "Event",
  },
  {
    id: 6,
    thumbnail: "/thumbnail.avif",
    video: "Showreel-c.mp4",
    title: "Social Campaign",
    client: "Client Name",
    category: "Digital",
  },
];

/* ─────────────────────────────────────────
   Main Work Section
───────────────────────────────────────── */
export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const gsapCtxRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isMobile = window.innerWidth <= 768;
    if (!isMobile) return;

    const initAnimations = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      gsapCtxRef.current = gsap.context(() => {
        const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

        // Navbar height — adjust if yours is different
        const NAVBAR = 72;
        // How much each card peeks below the previous when stacked
        const STACK_OFFSET = 10;

        cards.forEach((card, i) => {
          const topOffset = NAVBAR + i * STACK_OFFSET;

          // ── Entrance: fade + slide up on first scroll into view
          gsap.fromTo(
            card,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                once: true,
              },
            },
          );

          // ── Pin each card at its stacked position
          ScrollTrigger.create({
            trigger: card,
            start: `top ${topOffset}px`,
            endTrigger: sectionRef.current!,
            end: "bottom bottom",
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
          });

          // ── Scale down + round corners when next card slides over
          if (i < cards.length - 1) {
            gsap.to(card, {
              scale: 0.94,
              borderRadius: "22px",
              ease: "power1.inOut",
              scrollTrigger: {
                trigger: cards[i + 1],
                start: `top ${NAVBAR + (i + 1) * STACK_OFFSET}px`,
                end: `top ${NAVBAR + i * STACK_OFFSET}px`,
                scrub: 0.5,
              },
            });
          }
        });
      }, sectionRef);
    };

    initAnimations();

    return () => {
      gsapCtxRef.current?.revert();
    };
  }, []);

  return (
    <>
      <style>{`
        /* ── Mobile: stacked card styles ── */
        @media (max-width: 768px) {
          .work-section {
            overflow: visible !important;
            /* Extra bottom padding so last card has scroll room to pin */
            padding-bottom: 120px !important;
          }

          .work-grid-mobile {
            display: flex;
            flex-direction: column;
            gap: 0;
            padding: 0 16px;
          }

          .work-card-wrapper {
            background: #fff;
            border-radius: 18px;
            padding: 12px 12px 16px;
            margin-bottom: 20px;
            box-shadow:
              0 2px 4px rgba(0, 0, 0, 0.04),
              0 6px 20px rgba(0, 0, 0, 0.08),
              0 16px 48px rgba(0, 0, 0, 0.07);
            /* GSAP animates these */
            transform-origin: top center;
            will-change: transform, border-radius;
          }
        }

        /* ── Desktop: no card wrapper styles needed ── */
        @media (min-width: 769px) {
          .work-card-wrapper {
            background: transparent;
            padding: 0;
            box-shadow: none;
            border-radius: 0;
          }
        }
      `}</style>

      <section
        id="work"
        ref={sectionRef}
        className="work-section bg-[var(--cream)] py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
      >
        {/* Label */}
        <div className="flex items-center justify-center gap-4 font-[var(--font-primary)] text-xs font-semibold tracking-[0.2em] uppercase text-[rgba(26,16,8,0.3)] mb-4">
          <span className="block w-10 h-px bg-[rgba(26,16,8,0.15)]" />
          Selected Work
          <span className="block w-10 h-px bg-[rgba(26,16,8,0.15)]" />
        </div>

        {/* Heading */}
        <h2
          className="text-center font-[var(--font-display)] font-bold text-[var(--dark)] tracking-tight mb-14"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
        >
          Our Latest Work
        </h2>

        {/* ── MOBILE: stacked cards with GSAP pins ── */}
        <div className="block md:hidden work-grid-mobile">
          {works.map((item, i) => (
            <div
              key={item.id}
              className="work-card-wrapper"
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
            >
              <VideoCard item={item} />
            </div>
          ))}
        </div>

        {/* ── DESKTOP: original 3-col grid, no stacking ── */}
        <div className="hidden md:grid max-w-7xl mx-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {works.map((item) => (
            <VideoCard key={item.id} item={item} />
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-14">
          <Link
            href="/work"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[var(--dark)] text-[var(--cream)] font-[var(--font-primary)] text-xs font-semibold tracking-[0.18em] uppercase rounded-full transition-all duration-300 hover:bg-orange-600 hover:-translate-y-0.5 hover:gap-5 shadow-md hover:shadow-xl"
          >
            View All Work
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}

/* ─────────────────────────────────────────
   VideoCard — inline player with controls
   (unchanged from original)
───────────────────────────────────────── */
function VideoCard({ item }: { item: (typeof works)[0] }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (!hasStarted) setHasStarted(true);
    if (v.paused) {
      v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  }, [hasStarted]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    setCurrentTime(v.currentTime);
    setProgress((v.currentTime / v.duration) * 100 || 0);
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) setDuration(videoRef.current.duration);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const v = videoRef.current;
    const bar = progressRef.current;
    if (!v || !bar) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.max(
      0,
      Math.min(1, (e.clientX - rect.left) / rect.width),
    );
    v.currentTime = ratio * v.duration;
  };

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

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

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col gap-3 group/card">
      {/* ── Video Container ── */}
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden rounded-xl bg-black"
        style={{ aspectRatio: "16/9" }}
        onMouseMove={hasStarted ? resetHideTimer : undefined}
        onMouseLeave={() => {
          if (isPlaying) setShowControls(false);
        }}
      >
        {/* Thumbnail */}
        <Image
          src={item.thumbnail}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.03]"
          style={{
            opacity: hasStarted ? 0 : 1,
            transition: "opacity 0.4s ease",
          }}
        />

        {/* Video element */}
        <video
          ref={videoRef}
          src={item.video}
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            opacity: hasStarted ? 1 : 0,
            transition: "opacity 0.4s ease",
          }}
          preload="metadata"
          playsInline
          muted
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={() => {
            setIsPlaying(false);
            setHasStarted(false);
            setProgress(0);
          }}
        />

        {/* Big Play Button — before video starts */}
        {!hasStarted && (
          <>
            <style>{`
              @keyframes pitara-glow-ring {
                0%   { transform: scale(1);   opacity: 0.55; }
                100% { transform: scale(2.1); opacity: 0;    }
              }
              @keyframes pitara-glow-ring2 {
                0%   { transform: scale(1);   opacity: 0.35; }
                100% { transform: scale(2.6); opacity: 0;    }
              }
              @keyframes pitara-btn-pulse {
                0%, 100% { box-shadow: 0 0 0 0 rgba(234,88,12,0.55), 0 0 18px 4px rgba(234,88,12,0.3); }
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
                <span
                  className="absolute rounded-full bg-orange-500"
                  style={{
                    width: "56px",
                    height: "56px",
                    animation: "pitara-glow-ring 1.8s ease-out infinite",
                  }}
                />
                <span
                  className="absolute rounded-full bg-orange-500"
                  style={{
                    width: "56px",
                    height: "56px",
                    animation: "pitara-glow-ring2 1.8s ease-out infinite 0.6s",
                  }}
                />
                <div
                  className="relative w-14 h-14 rounded-full bg-orange-600 flex items-center justify-center text-white group-hover/play:scale-110 transition-transform duration-300"
                  style={{
                    animation: "pitara-btn-pulse 2s ease-in-out infinite",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6 ml-0.5"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </button>
          </>
        )}

        {/* Custom Controls — after video starts */}
        {hasStarted && (
          <>
            <div
              className="absolute inset-0 z-10 cursor-pointer"
              onClick={togglePlay}
            />

            {/* Centre pause indicator */}
            <div
              className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
              style={{
                opacity: showControls && !isPlaying ? 1 : 0,
                transition: "opacity 0.2s ease",
              }}
            >
              <div className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5 ml-0.5"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            {/* Bottom control bar */}
            <div
              className="absolute bottom-0 left-0 right-0 z-20 flex flex-col gap-2 px-3 pb-3 pt-8"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%)",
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
                  className="absolute left-0 top-0 h-full rounded-full bg-orange-500 transition-[width] duration-100"
                  style={{ width: `${progress}%` }}
                />
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-md opacity-0 group-hover/bar:opacity-100 transition-opacity duration-150 -ml-1.5"
                  style={{ left: `${progress}%` }}
                />
              </div>

              {/* Controls row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePlay();
                    }}
                    className="w-7 h-7 flex items-center justify-center text-white hover:text-orange-400 transition-colors duration-150"
                    aria-label={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-4 h-4"
                      >
                        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-4 h-4 ml-0.5"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </button>

                  <button
                    onClick={toggleMute}
                    className="w-7 h-7 flex items-center justify-center text-white hover:text-orange-400 transition-colors duration-150"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-4 h-4"
                      >
                        <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-4 h-4"
                      >
                        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                      </svg>
                    )}
                  </button>

                  <span
                    className="text-white/70 tabular-nums"
                    style={{
                      fontSize: "10px",
                      fontFamily: "var(--font-primary)",
                    }}
                  >
                    {fmt(currentTime)} / {fmt(duration)}
                  </span>
                </div>

                <button
                  onClick={toggleFullscreen}
                  className="w-7 h-7 flex items-center justify-center text-white hover:text-orange-400 transition-colors duration-150"
                  aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                >
                  {isFullscreen ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4"
                    >
                      <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4"
                    >
                      <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Card Meta */}
      <div className="flex flex-col gap-1 px-0.5">
        <span
          className="font-semibold uppercase tracking-[0.14em] text-orange-600"
          style={{ fontFamily: "var(--font-primary)", fontSize: "10px" }}
        >
          {item.category}
        </span>
        <p
          className="font-semibold text-[var(--dark)] tracking-tight"
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "clamp(14px, 1.2vw, 15px)",
          }}
        >
          {item.title}
        </p>
        <span
          className="text-[rgba(26,16,8,0.35)]"
          style={{ fontFamily: "var(--font-primary)", fontSize: "11px" }}
        >
          {item.client}
        </span>
      </div>
    </div>
  );
}
