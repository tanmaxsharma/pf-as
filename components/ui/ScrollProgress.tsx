"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";

export default function ScrollProgress() {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  // Track state in refs — no useState, no stale closures, no re-renders
  const isAtBottomRef = useRef(false);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const bar = progressBarRef.current;
    const container = containerRef.current;
    const arrow = arrowRef.current;
    const dot = dotRef.current;
    if (!bar || !container || !arrow || !dot) return;

    // Lenis isn't ready instantly — poll until it exists
    let lenis = getLenis();
    let pollInterval: ReturnType<typeof setInterval> | null = null;

    const attachListener = () => {
      lenis = getLenis();
      if (!lenis) return;
      if (pollInterval) clearInterval(pollInterval);
      lenis.on("scroll", handleScroll);
    };

    const handleScroll = ({ scroll, limit }: { scroll: number; limit: number }) => {
      const progress = limit > 0 ? scroll / limit : 0;

      // ── Visibility ──────────────────────────────────────────
      if (progress > 0.03 && !isVisibleRef.current) {
        isVisibleRef.current = true;
        gsap.to(container, { opacity: 1, duration: 0.4, ease: "power2.out" });
      } else if (progress <= 0.03 && isVisibleRef.current) {
        isVisibleRef.current = false;
        gsap.to(container, { opacity: 0, duration: 0.4, ease: "power2.out" });
      }

      // ── Progress bar fill (bottom → top) ────────────────────
      gsap.set(bar, { scaleY: progress });

      // ── Bottom state: swap bar → arrow ──────────────────────
      const atBottom = progress >= 0.95;

      if (atBottom && !isAtBottomRef.current) {
        isAtBottomRef.current = true;
        gsap.to(bar.parentElement, { opacity: 0, duration: 0.3, ease: "power2.out" });
        gsap.to(dot, { opacity: 0, duration: 0.2 });
        gsap.fromTo(
          arrow,
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.7)" }
        );
      } else if (!atBottom && isAtBottomRef.current) {
        isAtBottomRef.current = false;
        gsap.to(bar.parentElement, { opacity: 1, duration: 0.3, ease: "power2.out" });
        gsap.to(dot, { opacity: 1, duration: 0.2 });
        gsap.to(arrow, { opacity: 0, scale: 0.5, duration: 0.25, ease: "power2.in" });
      }
    };

    // Try immediately, then poll every 100ms until Lenis is ready
    if (lenis) {
      lenis.on("scroll", handleScroll);
    } else {
      pollInterval = setInterval(attachListener, 100);
    }

    return () => {
      if (pollInterval) clearInterval(pollInterval);
      getLenis()?.off("scroll", handleScroll);
    };
  }, []); // ← empty array: register once, never re-register

  const scrollToTop = () => {
    getLenis()?.scrollTo(0, {
      duration: 1.6,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        right: "28px",
        bottom: "36px",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: 0, // starts hidden, GSAP fades in
        pointerEvents: "none",
      }}
    >
      {/* Track */}
      <div
        style={{
          position: "relative",
          width: "2px",
          height: "80px",
          background: "rgba(192, 57, 43, 0.18)",
          borderRadius: "2px",
          overflow: "hidden",
          marginBottom: "8px",
        }}
      >
        {/* Fill — grows bottom to top */}
        <div
          ref={progressBarRef}
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "#c0392b",
            borderRadius: "2px",
            transformOrigin: "bottom center",
            transform: "scaleY(0)",
            willChange: "transform",
          }}
        />
      </div>

      {/* Dot */}
      <div
        ref={dotRef}
        style={{
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          background: "#c0392b",
          marginBottom: "8px",
        }}
      />

      {/* Arrow button — absolutely positioned over the dot */}
      <div
        ref={arrowRef}
        onClick={scrollToTop}
        style={{
          position: "absolute",
          bottom: 0,
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          border: "1.5px solid #c0392b",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0,
          transform: "scale(0.5)",
          background: "transparent",
          cursor: "pointer",
          pointerEvents: "auto",
          transition: "background 0.2s ease",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.background = "#c0392b";
          const svg = e.currentTarget.querySelector("svg path") as SVGPathElement;
          if (svg) svg.style.stroke = "#fff";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.background = "transparent";
          const svg = e.currentTarget.querySelector("svg path") as SVGPathElement;
          if (svg) svg.style.stroke = "#c0392b";
        }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M7 11V3M3 7l4-4 4 4"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: "#c0392b", transition: "stroke 0.2s ease" }}
          />
        </svg>
      </div>
    </div>
  );
}