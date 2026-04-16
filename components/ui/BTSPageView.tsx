// ✓ Production-ready — Pitara Filmz
"use client";

import Image from "next/image";
import {
  useRef,
  useState,
  useCallback,
  useEffect,
  type CSSProperties,
} from "react";
import { siteConfig } from "@/constants/site.config";
import type { BTSItem } from "@/types";
import PageHero from "@/components/ui/PageHero";

/* ─────────────────────────────────────────
   Types
───────────────────────────────────────── */
type Tab = "videos" | "images" | "reels";

/* ─────────────────────────────────────────
   Derived lists
───────────────────────────────────────── */
const allVideos = siteConfig.btsItems.filter((b) => b.type === "video");
const allImages = siteConfig.btsItems.filter((b) => b.type === "image");
const allReels = siteConfig.btsItems.filter((b) => b.type === "reel");

/* ─────────────────────────────────────────
   Shared layout styles
───────────────────────────────────────── */
const wrap: CSSProperties = {
  padding: "5rem 1.25rem 7rem",
  background: "var(--cream)",
  minHeight: "60vh",
};
const inner: CSSProperties = { maxWidth: "90rem", margin: "0 auto" };

/* ══════════════════════════════════════════════════════
   PAGE ROOT
══════════════════════════════════════════════════════ */
export default function BTSPageView() {
  const [tab, setTab] = useState<Tab>("videos");

  const count =
    tab === "videos"
      ? allVideos.length
      : tab === "images"
        ? allImages.length
        : allReels.length;

  return (
    <>
      <style>{`
        .bts-tab-bar {
          display: flex;
          justify-content: center;
          margin-bottom: 3rem;
          border: 1px solid rgba(26,16,8,0.1);
          border-radius: 9999px;
          width: fit-content;
          margin-inline: auto;
          overflow: hidden;
          background: rgba(26,16,8,0.03);
        }
        .bts-tab {
          font-family: var(--font-primary);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          padding: 0.65rem 1.8rem;
          border: none;
          background: transparent;
          color: rgba(26,16,8,0.4);
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }
        .bts-tab.active {
          background: var(--dark);
          color: var(--cream);
          border-radius: 9999px;
        }
        .bts-tab:not(.active):hover { color: var(--dark); }

        .bts-eyebrow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          font-family: var(--font-primary);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(26,16,8,0.28);
          margin-bottom: 1.25rem;
        }
        .bts-eyebrow span { display:block; width:2rem; height:1px; background:rgba(26,16,8,0.15); }

        .bts-count {
          font-family: var(--font-primary);
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: rgba(26,16,8,0.3);
          text-align: center;
          margin-bottom: 2.5rem;
          text-transform: uppercase;
        }

        /* ── VIDEO grid: 3 cols ── */
        .bts-video-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        @media (max-width: 900px) { .bts-video-grid { grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 560px) { .bts-video-grid { grid-template-columns: 1fr; } }

        /* ── REEL grid: 4 cols ── */
        .bts-reel-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }
        @media (max-width: 1024px) { .bts-reel-grid { grid-template-columns: repeat(3,1fr); } }
        @media (max-width: 680px)  { .bts-reel-grid { grid-template-columns: repeat(2,1fr); } }

        /* ── IMAGE masonry ── */
        .bts-image-grid { columns: 3; column-gap: 1rem; }
        @media (max-width: 900px) { .bts-image-grid { columns: 2; } }
        @media (max-width: 480px) { .bts-image-grid { columns: 1; } }
        .bts-img-item {
          break-inside: avoid;
          margin-bottom: 1rem;
          border-radius: 0.75rem;
          overflow: hidden;
          position: relative;
          cursor: pointer;
        }
        .bts-img-item img { width:100%; height:auto; display:block; transition: transform 0.5s cubic-bezier(0.22,0.68,0,1.2); }
        .bts-img-item:hover img { transform: scale(1.04); }
        .bts-img-overlay {
          position:absolute; inset:0;
          background: rgba(13,11,7,0);
          transition: background 0.3s;
          display:flex; align-items:flex-end; padding:1.1rem;
          border-radius: 0.75rem;
        }
        .bts-img-item:hover .bts-img-overlay { background: rgba(13,11,7,0.5); }
        .bts-img-meta { opacity:0; transform:translateY(6px); transition: opacity 0.25s, transform 0.25s; }
        .bts-img-item:hover .bts-img-meta { opacity:1; transform:translateY(0); }

        /* ── Shared card shell ── */
        .bts-card {
          background: #0d0b07;
          border-radius: 1rem;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0,0,0,0.08);
          transition: transform 0.35s cubic-bezier(0.22,0.68,0,1.2), box-shadow 0.35s;
        }
        .bts-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 18px 44px rgba(0,0,0,0.14);
        }

        /* ── Play button pulse rings ── */
        @keyframes bts-ring1 { 0%{transform:scale(1);opacity:.55} 100%{transform:scale(2.1);opacity:0} }
        @keyframes bts-ring2 { 0%{transform:scale(1);opacity:.35} 100%{transform:scale(2.6);opacity:0} }
        @keyframes bts-pulse {
          0%,100%{ box-shadow:0 0 0 0 rgba(192,57,43,0.55),0 0 18px 4px rgba(192,57,43,0.3); }
          50%    { box-shadow:0 0 0 10px rgba(192,57,43,0),0 0 28px 8px rgba(192,57,43,0.1); }
        }
        .bts-ring1 {
          position:absolute; width:56px; height:56px; border-radius:9999px;
          background:#c0392b;
          animation: bts-ring1 1.8s ease-out infinite;
        }
        .bts-ring2 {
          position:absolute; width:56px; height:56px; border-radius:9999px;
          background:#c0392b;
          animation: bts-ring2 1.8s ease-out infinite 0.6s;
        }
        .bts-play-core {
          position:relative;
          width:3.5rem; height:3.5rem; border-radius:9999px;
          background:#c0392b;
          display:flex; align-items:center; justify-content:center;
          color:#fff;
          animation: bts-pulse 2s ease-in-out infinite;
          transition: transform 0.3s;
        }
        .bts-play-btn-wrap:hover .bts-play-core { transform: scale(1.1); }

        /* ── Card meta below video ── */
        .bts-meta {
          display:flex; flex-direction:column; gap:0.2rem;
          padding: 0.75rem 0.9rem 1rem;
          background: #0d0b07;
        }
        .bts-meta-cat {
          font-family: var(--font-primary);
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #c0392b;
        }
        .bts-meta-title {
          font-family: var(--font-primary);
          font-size: clamp(13px,1.1vw,14px);
          font-weight: 600;
          color: rgba(243,238,231,0.9);
          margin: 0;
        }

        .bts-empty {
          text-align:center; padding:5rem 1rem;
          color: rgba(26,16,8,0.3);
          font-family: var(--font-primary);
          font-size: 0.85rem; letter-spacing: 0.06em;
        }
      `}</style>

      <PageHero
        title={
          <>
            Behind the lens —{" "}
            <em style={{ color: "#c0392b", fontStyle: "italic" }}>
              raw &amp; real
            </em>
          </>
        }
        subtitle="Lighting builds, camera work, post sessions — the craft that lives between the frames."
        backgroundVideo="https://res.cloudinary.com/dyslyp0if/video/upload/v1776331897/Showreel-c_xgzml4.mp4"
      />

      <section style={wrap}>
        <div style={inner}>
          <div className="bts-eyebrow">
            <span />
            Behind The Scenes
            <span />
          </div>

          <div className="bts-tab-bar" role="tablist">
            {(["videos", "images", "reels"] as Tab[]).map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                className={`bts-tab${tab === t ? " active" : ""}`}
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="bts-count">
            {count}{" "}
            {tab === "images" ? "photos" : tab === "reels" ? "reels" : "clips"}
          </div>

          {tab === "videos" && <VideoGrid items={allVideos} />}
          {tab === "images" && <ImageGrid items={allImages} />}
          {tab === "reels" && <ReelGrid items={allReels} />}
        </div>
      </section>
    </>
  );
}

/* ══════════════════════════════════════════════════════
   VIDEO GRID — 3 cols, 16:9
══════════════════════════════════════════════════════ */
function VideoGrid({ items }: { items: BTSItem[] }) {
  if (!items.length)
    return <div className="bts-empty">No video clips yet.</div>;
  return (
    <div className="bts-video-grid">
      {items.map((item) => (
        <InlineVideoCard key={item.id} item={item} ratio="16/9" />
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   REEL GRID — 4 cols, 9:16
══════════════════════════════════════════════════════ */
function ReelGrid({ items }: { items: BTSItem[] }) {
  if (!items.length) return <div className="bts-empty">No reels yet.</div>;
  return (
    <div className="bts-reel-grid">
      {items.map((item) => (
        <InlineVideoCard key={item.id} item={item} ratio="9/16" />
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   IMAGE GRID — masonry, natural aspect ratio
══════════════════════════════════════════════════════ */
function ImageGrid({ items }: { items: BTSItem[] }) {
  if (!items.length) return <div className="bts-empty">No photos yet.</div>;
  return (
    <div className="bts-image-grid">
      {items.map((item) => (
        <div key={item.id} className="bts-img-item">
          <img src={item.thumbnail} alt={item.title} loading="lazy" />
          <div className="bts-img-overlay">
            <div className="bts-img-meta">
              <span
                style={{
                  display: "block",
                  fontFamily: "var(--font-display)",
                  fontSize: "0.9rem",
                  color: "rgba(243,238,231,0.92)",
                  marginBottom: "0.2rem",
                }}
              >
                {item.title}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-primary)",
                  fontSize: "0.62rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase" as const,
                  color: "rgba(243,238,231,0.45)",
                }}
              >
                {item.projectRef}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   INLINE VIDEO CARD
   — full controls inside card: play/pause, mute,
     seek bar, time, fullscreen
   — pulsing play button before start
   — works for both 16:9 (videos) and 9:16 (reels)
══════════════════════════════════════════════════════ */
function InlineVideoCard({
  item,
  ratio,
}: {
  item: BTSItem;
  ratio: "16/9" | "9/16";
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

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

  const toggleMute = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  }, []);

  const handleSeek = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const v = videoRef.current;
    const bar = progressRef.current;
    if (!v || !bar) return;
    const rect = bar.getBoundingClientRect();
    const r = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    v.currentTime = r * v.duration;
  }, []);

  const toggleFullscreen = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) el.requestFullscreen();
    else document.exitFullscreen();
  }, []);

  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const resetHideTimer = useCallback(() => {
    setShowControls(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 2500);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) setShowControls(true);
  }, [isPlaying]);

  const fmt = (s: number) =>
    `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  return (
    <div className="bts-card group/card">
      {/* Video wrapper */}
      <div
        ref={containerRef}
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: ratio,
          background: "#000",
          overflow: "hidden",
        }}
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
          sizes={ratio === "9/16" ? "25vw" : "33vw"}
          style={{
            objectFit: "cover",
            opacity: hasStarted ? 0 : 1,
            transition: "opacity 0.4s ease",
          }}
          className="transition-transform duration-700 ease-out group-hover/card:scale-[1.03]"
        />

        {/* Video */}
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
          onTimeUpdate={() => {
            const v = videoRef.current;
            if (!v) return;
            setCurrentTime(v.currentTime);
            setProgress((v.currentTime / v.duration) * 100 || 0);
          }}
          onLoadedMetadata={() => {
            if (videoRef.current) setDuration(videoRef.current.duration);
          }}
          onEnded={() => {
            setIsPlaying(false);
            setHasStarted(false);
            setProgress(0);
          }}
        />

        {/* ── Big play button (before start) ── */}
        {!hasStarted && (
          <button
            onClick={togglePlay}
            className="bts-play-btn-wrap"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              zIndex: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "none",
              background: "transparent",
              cursor: "pointer",
            }}
            aria-label="Play"
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.22)",
                transition: "background 0.3s",
              }}
              className="group-hover/play:bg-black/40"
            />
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span className="bts-ring1" />
              <span className="bts-ring2" />
              <div className="bts-play-core">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{
                    width: "1.4rem",
                    height: "1.4rem",
                    marginLeft: "2px",
                  }}
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </button>
        )}

        {/* ── Controls (after start) ── */}
        {hasStarted && (
          <>
            {/* Click overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 10,
                cursor: "pointer",
              }}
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
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{
                    width: "1.2rem",
                    height: "1.2rem",
                    marginLeft: "2px",
                  }}
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            {/* Bottom bar */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 20,
                display: "flex",
                flexDirection: "column",
                gap: "0.45rem",
                padding: "2rem 0.75rem 0.7rem",
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.78) 0%, transparent 100%)",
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
                className="group/bar"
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
                    transition: "width 0.1s",
                  }}
                />
                <div
                  className="opacity-0 group-hover/bar:opacity-100 transition-opacity duration-150"
                  style={{
                    position: "absolute",
                    top: "50%",
                    transform: "translateY(-50%) translateX(-50%)",
                    width: "0.75rem",
                    height: "0.75rem",
                    borderRadius: "9999px",
                    background: "#fff",
                    left: `${progress}%`,
                    boxShadow: "0 1px 4px rgba(0,0,0,0.4)",
                  }}
                />
              </div>

              {/* Controls row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.35rem",
                  }}
                >
                  {/* Play/Pause */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePlay();
                    }}
                    style={{
                      width: "1.75rem",
                      height: "1.75rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      transition: "color 0.15s",
                    }}
                    className="hover:text-[#c0392b]"
                    aria-label={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        style={{ width: "1rem", height: "1rem" }}
                      >
                        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        style={{
                          width: "1rem",
                          height: "1rem",
                          marginLeft: "1px",
                        }}
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </button>

                  {/* Mute */}
                  <button
                    onClick={toggleMute}
                    style={{
                      width: "1.75rem",
                      height: "1.75rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      transition: "color 0.15s",
                    }}
                    className="hover:text-[#c0392b]"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        style={{ width: "1rem", height: "1rem" }}
                      >
                        <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        style={{ width: "1rem", height: "1rem" }}
                      >
                        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                      </svg>
                    )}
                  </button>

                  {/* Time */}
                  <span
                    style={{
                      fontFamily: "var(--font-primary)",
                      fontSize: "10px",
                      color: "rgba(255,255,255,0.65)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {fmt(currentTime)} / {fmt(duration)}
                  </span>
                </div>

                {/* Fullscreen */}
                <button
                  onClick={toggleFullscreen}
                  style={{
                    width: "1.75rem",
                    height: "1.75rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    transition: "color 0.15s",
                  }}
                  className="hover:text-[#c0392b]"
                  aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                >
                  {isFullscreen ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      style={{ width: "1rem", height: "1rem" }}
                    >
                      <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      style={{ width: "1rem", height: "1rem" }}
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

      {/* Card meta */}
      <div className="bts-meta">
        <span className="bts-meta-cat">{item.projectRef}</span>
        <p className="bts-meta-title">{item.title}</p>
      </div>
    </div>
  );
}
