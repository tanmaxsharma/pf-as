// ✓ Production-ready — Pitara Filmz
"use client";

import Image from "next/image";
import { useMemo, useRef, useState, type CSSProperties } from "react";
import { siteConfig } from "@/constants/site.config";
import type { WorkItem } from "@/types";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import VideoModal from "@/components/ui/VideoModal";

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
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: "1.5rem",
};

const card: CSSProperties = {
  borderRadius: "1rem",
  overflow: "hidden",
  background: "var(--cream-alt)",
  border: "1px solid rgba(26, 16, 8, 0.06)",
  cursor: "pointer",
  transition: "transform 0.35s ease, box-shadow 0.35s ease",
};

export default function WorkPageView() {
  const [filter, setFilter] = useState<string>("All");
  const [open, setOpen] = useState<WorkItem | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(gridRef, "staggerReveal", { start: "top 88%" });

  const items = useMemo(() => {
    if (filter === "All") return siteConfig.workItems;
    return siteConfig.workItems.filter((w) => w.category === filter);
  }, [filter]);

  return (
    <>
      <PageHero
        title={<>Selected work — <em style={{ color: "#c0392b", fontStyle: "italic" }}>in motion</em></>}
        subtitle="Commercials, films, music videos, and branded stories — crafted with intent, cut with precision."
        backgroundVideo={siteConfig.media.showreelUrl}
      />

      <section style={section}>
        <div style={container}>
          <SectionHeading
            eyebrow="Portfolio"
            title="Projects"
            subtext="Filter by category. Click a card to watch the piece."
            align="center"
          />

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
                    background: active ? "rgba(192, 57, 43, 0.08)" : "transparent",
                    color: active ? "#c0392b" : "rgba(26, 16, 8, 0.55)",
                    cursor: "pointer",
                  }}
                >
                  {f}
                </button>
              );
            })}
          </div>

          <div ref={gridRef} style={grid}>
            {items.map((item) => (
              <div
                key={item.id}
                data-stagger
                role="button"
                tabIndex={0}
                style={card}
                onClick={() => setOpen(item)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setOpen(item);
                }}
                onMouseEnter={(e) => {
                  setHoverId(item.id);
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 22px 50px rgba(26, 16, 8, 0.12)";
                }}
                onMouseLeave={(e) => {
                  setHoverId(null);
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{ position: "relative", aspectRatio: "16 / 10" }}>
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background:
                        hoverId === item.id
                          ? "rgba(13,11,7,0.45)"
                          : "rgba(13,11,7,0)",
                      transition: "background 0.3s ease",
                    }}
                  >
                    <span
                      style={{
                        width: "3rem",
                        height: "3rem",
                        borderRadius: "9999px",
                        background: "#c0392b",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        opacity: hoverId === item.id ? 1 : 0,
                        transform:
                          hoverId === item.id ? "scale(1)" : "scale(0.9)",
                        transition: "opacity 0.25s ease, transform 0.25s ease",
                        fontSize: "1.1rem",
                      }}
                    >
                      ▶
                    </span>
                  </div>
                </div>
                <div style={{ padding: "1.1rem 1.25rem 1.35rem" }}>
                  <div style={{ marginBottom: "0.5rem" }}>
                    <Tag label={item.category} />
                  </div>
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.15rem",
                      margin: "0.25rem 0",
                      color: "var(--dark)",
                    }}
                  >
                    {item.title}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-primary)",
                      fontSize: "0.85rem",
                      color: "rgba(26, 16, 8, 0.45)",
                      margin: 0,
                    }}
                  >
                    {item.client}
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
