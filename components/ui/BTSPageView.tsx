// ✓ Production-ready — Pitara Filmz
"use client";

import Image from "next/image";
import { useMemo, useRef, useState, type CSSProperties } from "react";
import { siteConfig } from "@/constants/site.config";
import type { BTSItem } from "@/types";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import VideoModal from "@/components/ui/VideoModal";

const section: CSSProperties = {
  padding: "5rem 1rem 6rem",
  background: "var(--cream)",
};

const container: CSSProperties = {
  maxWidth: "80rem",
  margin: "0 auto",
};

const tabs: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.5rem",
  justifyContent: "center",
  marginBottom: "2.5rem",
};

const grid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
  gap: "1.25rem",
};

const card: CSSProperties = {
  borderRadius: "1rem",
  overflow: "hidden",
  cursor: "pointer",
  background: "var(--dark-section)",
  border: "1px solid rgba(243,238,231,0.06)",
  transition: "transform 0.3s ease",
};

export default function BTSPageView() {
  const [cat, setCat] = useState<string>("all");
  const [open, setOpen] = useState<BTSItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(gridRef, "fadeInUp", { start: "top 90%" });

  const items = useMemo(() => {
    if (cat === "all") return siteConfig.btsItems;
    return siteConfig.btsItems.filter((b) => b.categoryId === cat);
  }, [cat]);

  const categoryLabel = (id: string) =>
    siteConfig.btsCategories.find((c) => c.id === id)?.label ?? id;

  return (
    <>
      <PageHero
        title={<>Behind the scenes — <em style={{ color: "#c0392b", fontStyle: "italic" }}>raw & real</em></>}
        subtitle="Lighting checks, camera builds, post sessions — the craft behind the frame."
        backgroundVideo={siteConfig.media.showreelUrl}
      />

      <section style={section}>
        <div style={container}>
          <SectionHeading
            eyebrow="BTS"
            title="On set & in post"
            subtext="Tap a card to play the clip. Filter by category."
            align="center"
          />

          <div style={tabs}>
            {siteConfig.btsCategories.map((c) => {
              const active = c.id === cat;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCat(c.id)}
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
                    background: active ? "rgba(192, 57, 43, 0.08)" : "transparent",
                    color: active ? "#c0392b" : "rgba(26, 16, 8, 0.55)",
                    cursor: "pointer",
                  }}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <div ref={gridRef} style={grid}>
            {items.map((item) => (
              <div
                key={item.id}
                style={card}
                role="button"
                tabIndex={0}
                onClick={() => setOpen(item)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setOpen(item);
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ position: "relative", aspectRatio: "3 / 4" }}>
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div style={{ padding: "1rem 1.1rem 1.25rem" }}>
                  <Tag label={categoryLabel(item.categoryId)} color="light" />
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.05rem",
                      color: "var(--light)",
                      margin: "0.5rem 0 0.25rem",
                    }}
                  >
                    {item.title}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-primary)",
                      fontSize: "0.8rem",
                      color: "rgba(243,238,231,0.45)",
                      margin: 0,
                    }}
                  >
                    Ref: {item.projectRef}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <VideoModal
        videoUrl={open?.videoUrl ?? ""}
        isOpen={!!open}
        onClose={() => setOpen(null)}
      />
    </>
  );
}
