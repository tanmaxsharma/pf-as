// ✓ Production-ready — Pitara Filmz
"use client";

import type { CSSProperties, ReactNode } from "react";

export interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  subtext?: ReactNode;
  align?: "left" | "center";
  /** `dark` = text for `--dark-section` backgrounds */
  tone?: "light" | "dark";
}

export default function SectionHeading({
  eyebrow,
  title,
  subtext,
  align = "center",
  tone = "light",
}: SectionHeadingProps) {
  const onDarkBg = tone === "dark";
  const wrap: CSSProperties = {
    textAlign: align,
    marginBottom: "3rem",
    maxWidth: align === "center" ? "52rem" : "100%",
    marginLeft: align === "center" ? "auto" : 0,
    marginRight: align === "center" ? "auto" : 0,
  };

  const eyebrowRow: CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: align === "center" ? "center" : "flex-start",
    gap: "1rem",
    fontFamily: "var(--font-primary)",
    fontSize: "0.7rem",
    fontWeight: 600,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: onDarkBg ? "rgba(243, 238, 231, 0.35)" : "rgba(26, 16, 8, 0.35)",
    marginBottom: "1rem",
  };

  const line: CSSProperties = {
    width: "2.5rem",
    height: "1px",
    background: onDarkBg ? "rgba(243, 238, 231, 0.15)" : "rgba(26, 16, 8, 0.2)",
  };

  const titleStyle: CSSProperties = {
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    color: onDarkBg ? "var(--light)" : "var(--dark)",
    letterSpacing: "-0.02em",
    lineHeight: 1.1,
    fontSize: "clamp(1.75rem, 4vw, 3rem)",
    margin: 0,
  };

  const subStyle: CSSProperties = {
    marginTop: "1rem",
    fontFamily: "var(--font-primary)",
    fontSize: "0.95rem",
    lineHeight: 1.65,
    color: onDarkBg ? "rgba(243, 238, 231, 0.55)" : "rgba(26, 16, 8, 0.58)",
    maxWidth: "36rem",
    marginLeft: align === "center" ? "auto" : 0,
    marginRight: align === "center" ? "auto" : 0,
  };

  return (
    <header style={wrap}>
      <div style={eyebrowRow}>
        {align === "center" ? <span style={line} /> : null}
        <span>{eyebrow}</span>
        {align === "center" ? <span style={line} /> : null}
      </div>
      <h2 style={titleStyle}>{title}</h2>
      {subtext ? <p style={subStyle}>{subtext}</p> : null}
    </header>
  );
}
