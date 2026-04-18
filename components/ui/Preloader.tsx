"use client";

import { useEffect, useState, useRef } from "react";

interface PreloaderProps {
  onComplete?: () => void;
  duration?: number;
}

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export default function Preloader({ onComplete, duration = 1800 }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting]   = useState(false);
  const [hidden,  setHidden]    = useState(false);

  const rafRef       = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const raw   = Math.min((timestamp - startTimeRef.current) / duration, 1);
      const eased = easeOutExpo(raw);
      setProgress(Math.round(eased * 100));

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => {
            setHidden(true);
            onComplete?.();
          }, 650);
        }, 200);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [duration, onComplete]);

  if (hidden) return null;

  const displayPct = String(progress).padStart(3, "\u2007");

  return (
    <div
      aria-hidden="true"
      data-exiting={exiting || undefined}
      className="pl-root"
    >
      <div className="pl-grain" />

      <div className="pl-logo-wrap">
        <div className="pl-glow" />
        <img
          src="https://res.cloudinary.com/dyslyp0if/image/upload/v1776341827/pitara_logo_oyr31i.png"
          alt="Pitara Filmz"
          width={120}
          height={120}
          draggable={false}
          className="pl-logo"
        />
      </div>

      <div className="pl-footer">
        <div
          className="pl-track"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="pl-fill"  style={{ width: `${progress}%` }} />
          <div className="pl-shimmer" style={{ left: `${progress}%` }} />
        </div>
        <p className="pl-pct">
          <span className="pl-pct-num">{displayPct}</span>
          <span className="pl-pct-sign">%</span>
        </p>
      </div>
    </div>
  );
}