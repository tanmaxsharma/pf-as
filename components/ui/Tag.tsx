// ✓ Production-ready — Pitara Filmz
"use client";

import type { CSSProperties } from "react";

export interface TagProps {
  label: string;
  color?: "orange" | "muted" | "light";
}

const palettes: Record<NonNullable<TagProps["color"]>, CSSProperties> = {
  orange: {
    color: "#c0392b",
    borderColor: "rgba(192, 57, 43, 0.35)",
    background: "rgba(192, 57, 43, 0.06)",
  },
  muted: {
    color: "rgba(26, 16, 8, 0.55)",
    borderColor: "rgba(26, 16, 8, 0.12)",
    background: "rgba(26, 16, 8, 0.04)",
  },
  light: {
    color: "rgba(243, 238, 231, 0.75)",
    borderColor: "rgba(243, 238, 231, 0.12)",
    background: "rgba(243, 238, 231, 0.05)",
  },
};

export default function Tag({ label, color = "orange" }: TagProps) {
  const style: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    fontFamily: "var(--font-primary)",
    fontSize: "0.65rem",
    fontWeight: 600,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    padding: "0.35rem 0.85rem",
    borderRadius: "9999px",
    border: "1px solid",
    ...palettes[color],
  };

  return <span style={style}>{label}</span>;
}
