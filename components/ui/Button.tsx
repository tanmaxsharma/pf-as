// ✓ Production-ready — Pitara Filmz
"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "icon";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

const base: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.5rem",
  fontFamily: "var(--font-primary)",
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase" as const,
  borderRadius: "9999px",
  border: "none",
  cursor: "pointer",
  transition: "transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease",
};

const sizes: Record<ButtonSize, CSSProperties> = {
  sm: { fontSize: "0.7rem", padding: "0.55rem 1rem" },
  md: { fontSize: "0.8rem", padding: "0.85rem 1.75rem" },
  lg: { fontSize: "0.85rem", padding: "1rem 2rem" },
};

const variants: Record<ButtonVariant, CSSProperties> = {
  primary: {
    background: "var(--dark)",
    color: "var(--light)",
    boxShadow: "0 10px 30px rgba(26, 16, 8, 0.2)",
  },
  secondary: {
    background: "#c0392b",
    color: "var(--light)",
    boxShadow: "0 10px 28px rgba(192, 57, 43, 0.35)",
  },
  ghost: {
    background: "transparent",
    color: "var(--dark)",
    border: "2px solid rgba(26, 16, 8, 0.12)",
    boxShadow: "none",
  },
  icon: {
    background: "var(--light)",
    color: "var(--dark)",
    border: "1px solid rgba(26, 16, 8, 0.1)",
    width: "2.75rem",
    height: "2.75rem",
    padding: 0,
    borderRadius: "9999px",
  },
};

export default function Button({
  label,
  href,
  onClick,
  variant = "primary",
  size = "md",
  icon,
  type = "button",
  disabled,
  ariaLabel,
  className,
}: ButtonProps) {
  const style: CSSProperties = {
    ...base,
    ...sizes[size],
    ...variants[variant],
    opacity: disabled ? 0.45 : 1,
    pointerEvents: disabled ? "none" : "auto",
  };

  const content = (
    <>
      {icon}
      {variant !== "icon" && label ? <span>{label}</span> : null}
      {variant === "icon" && !icon && label ? (
        <span
          style={{
            position: "absolute",
            width: 1,
            height: 1,
            overflow: "hidden",
            clip: "rect(0 0 0 0)",
          }}
        >
          {label}
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={className}
        style={style}
        aria-label={ariaLabel ?? label}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={style}
      aria-label={ariaLabel ?? label}
      onMouseEnter={(e) => {
        if (!disabled) e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {content}
    </button>
  );
}
