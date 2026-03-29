// ✓ Production-ready — Pitara Filmz
"use client";

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { clipPathReveal, initGSAP } from "@/lib/gsap";

export interface PageHeroProps {
  title: ReactNode;
  subtitle?: ReactNode;
  backgroundVideo?: string;
}

const section: CSSProperties = {
  position: "relative",
  minHeight: "52vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  paddingTop: "calc(var(--nav-h) + 2.5rem)",
  paddingBottom: "4rem",
  paddingLeft: "1rem",
  paddingRight: "1rem",
  background: "var(--cream)",
  overflow: "hidden",
};

const videoWrap: CSSProperties = {
  position: "absolute",
  inset: 0,
  zIndex: 0,
  opacity: 0.35,
};

const vignette: CSSProperties = {
  position: "absolute",
  inset: 0,
  zIndex: 1,
  background:
    "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.35) 100%)",
  pointerEvents: "none",
};

const inner: CSSProperties = {
  position: "relative",
  zIndex: 2,
  maxWidth: "56rem",
  textAlign: "center",
};

const eyebrow: CSSProperties = {
  fontFamily: "var(--font-primary)",
  fontSize: "0.7rem",
  fontWeight: 600,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: "rgba(26, 16, 8, 0.45)",
  marginBottom: "1rem",
};

const titleStyle: CSSProperties = {
  fontFamily: "var(--font-display)",
  fontWeight: 700,
  color: "var(--dark)",
  letterSpacing: "-0.03em",
  lineHeight: 1.05,
  fontSize: "clamp(2.25rem, 6vw, 4rem)",
  margin: 0,
};

const subStyle: CSSProperties = {
  marginTop: "1.25rem",
  fontFamily: "var(--font-primary)",
  fontSize: "1rem",
  lineHeight: 1.65,
  color: "rgba(26, 16, 8, 0.55)",
};

export default function PageHero({
  title,
  subtitle,
  backgroundVideo,
}: PageHeroProps) {
  const clipRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    initGSAP();
    if (clipRef.current) {
      clipPathReveal(clipRef.current, { duration: 1.15, ease: "power4.inOut" });
    }
  }, []);

  return (
    <section style={section}>
      {backgroundVideo ? (
        <div style={videoWrap} aria-hidden>
          <video
            src={backgroundVideo}
            muted
            loop
            autoPlay
            playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div style={vignette} />
        </div>
      ) : null}

      <div ref={clipRef} style={inner}>
        <p style={eyebrow}>Pitara Filmz</p>
        <h1 style={titleStyle}>{title}</h1>
        {subtitle ? <p style={subStyle}>{subtitle}</p> : null}
      </div>
    </section>
  );
}
