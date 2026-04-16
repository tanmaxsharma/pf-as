// ✓ Production-ready — Pitara Filmz
"use client";

import Image from "next/image";
import { useMemo, useRef, useState, useCallback, useEffect, type CSSProperties } from "react";
import { siteConfig } from "@/constants/site.config";
import type { WorkItem } from "@/types";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";

/* ─── layout styles ─────────────────────────────────── */

const section: CSSProperties = {
  padding: "5rem 1rem",
  background: "var(--cream)",
};

const container: CSSProperties = {
  maxWidth: "80rem",
  margin: "0 auto",
};

const filterRow: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.5rem",
  justifyContent: "center",
  marginBottom: "2.5rem",
};

const grid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
  gap: "1.5rem",
};

/* ─── WorkPageView ───────────────────────────────────── */

export default function WorkPageView() {
  const [filter, setFilter] = useState<string>("All");
  const gridRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(gridRef, "staggerReveal", { start: "top 88%" });

  const items = useMemo(() => {
    if (filter === "All") return siteConfig.workItems;
    return siteConfig.workItems.filter((w) =>
      (w.tags as readonly string[]).includes(filter)
    );
  }, [filter]);

  return (
    <>
      <PageHero
        title={
          <>
            Selected work —{" "}
            <em style={{ color: "#c0392b", fontStyle: "italic" }}>in motion</em>
          </>
        }
        subtitle="Commercials, films, music videos, and branded stories — crafted with intent, cut with precision."
        backgroundVideo="https://res.cloudinary.com/dyslyp0if/video/upload/v1776331897/Showreel-c_xgzml4.mp4"
      />

      <section style={section}>
        <div style={container}>
          <SectionHeading
            eyebrow="Portfolio"
            title="Projects"
            subtext="Filter by category. Click a card to watch the piece."
            align="center"
          />

          {/* Filter pills */}
          <div style={filterRow}>
            {siteConfig.workFilters.map((f) => {
              const active = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  style={{
                    fontFamily: "var(--font-primary)",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    padding: "0.55rem 1rem",
                    borderRadius: "9999px",
                    border: active
                      ? "1px solid #c0392b"
                      : "1px solid rgba(26, 16, 8, 0.12)",
                    background: active
                      ? "rgba(192, 57, 43, 0.08)"
                      : "transparent",
                    color: active ? "#c0392b" : "rgba(26, 16, 8, 0.55)",
                    cursor: "pointer",
                  }}
                >
                  {f}
                </button>
              );
            })}
          </div>

          {/* Cards grid */}
          <div ref={gridRef} style={grid}>
            {items.map((item) => (
              <div key={item.id} data-stagger>
                <VideoCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── VideoCard — inline player ─────────────────────── */

function VideoCard({ item }: { item: WorkItem }) {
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
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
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
    <div
      style={{
        borderRadius: "1rem",
        overflow: "hidden",
        background: "var(--cream-alt)",
        border: "1px solid rgba(26, 16, 8, 0.06)",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
      }}
    >
      {/* ── Video container ── */}
      <div
        ref={containerRef}
        style={{ position: "relative", aspectRatio: "16/9", background: "#000", cursor: "pointer" }}
        onMouseMove={hasStarted ? resetHideTimer : undefined}
        onMouseLeave={() => { if (isPlaying) setShowControls(false); }}
      >
        {/* Thumbnail */}
        <Image
          src={item.thumbnail}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          style={{
            objectFit: "cover",
            opacity: hasStarted ? 0 : 1,
            transition: "opacity 0.4s ease",
          }}
        />

        {/* Video element */}
        <video
          ref={videoRef}
          src={item.videoUrl}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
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

        {/* Big play button — before video starts */}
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
                0%, 100% { box-shadow: 0 0 0 0 rgba(192,57,43,0.55), 0 0 18px 4px rgba(192,57,43,0.3); }
                50%       { box-shadow: 0 0 0 10px rgba(192,57,43,0), 0 0 28px 8px rgba(192,57,43,0.15); }
              }
              .pitara-play-btn:hover { transform: scale(1.1); }
            `}</style>
            <button
              onClick={togglePlay}
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                height: "100%",
                background: "rgba(13,11,7,0.2)",
                border: "none",
                cursor: "pointer",
                zIndex: 10,
              }}
              aria-label="Play video"
            >
              <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span
                  style={{
                    position: "absolute",
                    width: "56px",
                    height: "56px",
                    borderRadius: "9999px",
                    background: "#c0392b",
                    animation: "pitara-glow-ring 1.8s ease-out infinite",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    width: "56px",
                    height: "56px",
                    borderRadius: "9999px",
                    background: "#c0392b",
                    animation: "pitara-glow-ring2 1.8s ease-out infinite 0.6s",
                  }}
                />
                <div
                  className="pitara-play-btn"
                  style={{
                    position: "relative",
                    width: "3.5rem",
                    height: "3.5rem",
                    borderRadius: "9999px",
                    background: "#c0392b",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    transition: "transform 0.3s ease",
                    animation: "pitara-btn-pulse 2s ease-in-out infinite",
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "1.4rem", height: "1.4rem", marginLeft: "3px" }}>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </button>
          </>
        )}

        {/* Custom controls — after video starts */}
        {hasStarted && (
          <>
            {/* Click overlay for play/pause */}
            <div
              style={{ position: "absolute", inset: 0, zIndex: 10, cursor: "pointer" }}
              onClick={togglePlay}
            />

            {/* Centre pause indicator */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 20,
                pointerEvents: "none",
                opacity: showControls && !isPlaying ? 1 : 0,
                transition: "opacity 0.2s ease",
              }}
            >
              <div
                style={{
                  width: "3rem",
                  height: "3rem",
                  borderRadius: "9999px",
                  background: "rgba(0,0,0,0.5)",
                  backdropFilter: "blur(4px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "1.25rem", height: "1.25rem", marginLeft: "2px" }}>
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            {/* Bottom control bar */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 20,
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
                padding: "2rem 0.75rem 0.75rem",
                background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%)",
                opacity: showControls ? 1 : 0,
                transform: showControls ? "translateY(0)" : "translateY(6px)",
                transition: "opacity 0.3s ease, transform 0.3s ease",
                pointerEvents: showControls ? "auto" : "none",
              }}
            >
              {/* Progress bar */}
              <div
                ref={progressRef}
                onClick={handleSeek}
                style={{
                  position: "relative",
                  width: "100%",
                  height: "3px",
                  borderRadius: "9999px",
                  background: "rgba(255,255,255,0.2)",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    height: "100%",
                    borderRadius: "9999px",
                    background: "#c0392b",
                    width: `${progress}%`,
                    transition: "width 0.1s linear",
                  }}
                />
              </div>

              {/* Controls row */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  {/* Play/Pause */}
                  <button
                    onClick={(e) => { e.stopPropagation(); togglePlay(); }}
                    style={ctrlBtn}
                    aria-label={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? (
                      <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "1rem", height: "1rem" }}>
                        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "1rem", height: "1rem", marginLeft: "2px" }}>
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </button>

                  {/* Mute */}
                  <button onClick={toggleMute} style={ctrlBtn} aria-label={isMuted ? "Unmute" : "Mute"}>
                    {isMuted ? (
                      <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "1rem", height: "1rem" }}>
                        <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "1rem", height: "1rem" }}>
                        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                      </svg>
                    )}
                  </button>

                  {/* Time */}
                  <span
                    style={{
                      color: "rgba(255,255,255,0.7)",
                      fontSize: "10px",
                      fontFamily: "var(--font-primary)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {fmt(currentTime)} / {fmt(duration)}
                  </span>
                </div>

                {/* Fullscreen */}
                <button onClick={toggleFullscreen} style={ctrlBtn} aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}>
                  {isFullscreen ? (
                    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "1rem", height: "1rem" }}>
                      <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "1rem", height: "1rem" }}>
                      <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Card meta */}
      <div style={{ padding: "0 1.25rem 1.25rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
        <div style={{ marginBottom: "0.25rem" }}>
          <Tag label={item.category} />
        </div>
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.1rem",
            margin: 0,
            color: "var(--dark)",
            fontWeight: 600,
          }}
        >
          {item.title}
        </p>
        <p
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "0.8rem",
            color: "rgba(26, 16, 8, 0.4)",
            margin: 0,
          }}
        >
          {item.client}
        </p>
      </div>
    </div>
  );
}

/* ─── shared control button style ───────────────────── */
const ctrlBtn: CSSProperties = {
  width: "1.75rem",
  height: "1.75rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "transparent",
  border: "none",
  color: "white",
  cursor: "pointer",
  padding: 0,
  opacity: 0.85,
};