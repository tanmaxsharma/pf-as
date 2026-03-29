// ✓ Production-ready — Pitara Filmz
"use client";

import { useEffect, type CSSProperties } from "react";

export interface VideoModalProps {
  videoUrl: string;
  isOpen: boolean;
  onClose: () => void;
}

const backdrop: CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 400,
  background: "rgba(13, 11, 7, 0.92)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "1rem",
};

const frame: CSSProperties = {
  position: "relative",
  width: "min(1100px, 100%)",
  aspectRatio: "16 / 9",
  borderRadius: "1rem",
  overflow: "hidden",
  boxShadow: "0 30px 80px rgba(0,0,0,0.55)",
  background: "#000",
};

const closeBtn: CSSProperties = {
  position: "absolute",
  top: "1rem",
  right: "1rem",
  zIndex: 2,
  width: "2.75rem",
  height: "2.75rem",
  borderRadius: "9999px",
  border: "1px solid rgba(243,238,231,0.2)",
  background: "rgba(13,11,7,0.65)",
  color: "var(--light)",
  cursor: "pointer",
  fontSize: "1.25rem",
  lineHeight: 1,
};

export default function VideoModal({
  videoUrl,
  isOpen,
  onClose,
}: VideoModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      style={backdrop}
      role="dialog"
      aria-modal="true"
      aria-label="Video player"
      onClick={onClose}
    >
      <div
        style={frame}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          style={closeBtn}
          onClick={onClose}
          aria-label="Close video"
        >
          ×
        </button>
        <video
          src={videoUrl}
          controls
          autoPlay
          playsInline
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
    </div>
  );
}
