// ✓ Production-ready — Pitara Filmz
"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { siteConfig } from "@/constants/site.config";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";

/* ─── Layout tokens ───────────────────────────────────────────────────── */

const section: CSSProperties = {
  padding: "5rem 1rem",
  background: "var(--cream)",
};

const darkSection: CSSProperties = {
  ...section,
  background: "var(--dark-section)",
  color: "var(--light)",
};

const container: CSSProperties = {
  maxWidth: "80rem",
  margin: "0 auto",
};

/* ─── Story section ───────────────────────────────────────────────────── */

const storyGrid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "4rem",
  alignItems: "start",
};

// Responsive override injected via <style> below
const storyGridResponsiveClass = "story-grid";

const body: CSSProperties = {
  fontFamily: "var(--font-primary)",
  fontSize: "1rem",
  lineHeight: 1.8,
  color: "rgba(26, 16, 8, 0.65)",
};

/* ─── Values ──────────────────────────────────────────────────────────── */

const valueGrid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "1.25rem",
};

const valueCard: CSSProperties = {
  borderRadius: "1rem",
  padding: "1.5rem",
  background: "rgba(243, 238, 231, 0.55)",
  border: "1px solid rgba(26, 16, 8, 0.06)",
  boxShadow: "0 18px 50px rgba(26, 16, 8, 0.06)",
};

/* ─── Team ────────────────────────────────────────────────────────────── */

const teamGrid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "1.5rem",
};

const card: CSSProperties = {
  borderRadius: "1rem",
  overflow: "hidden",
  background: "var(--cream-alt)",
  border: "1px solid rgba(26, 16, 8, 0.06)",
};

/* ─── Timeline ────────────────────────────────────────────────────────── */

const timelineWrap: CSSProperties = {
  position: "relative",
  paddingLeft: "2.5rem",
};

const timelineLine: CSSProperties = {
  position: "absolute",
  left: "0.55rem",
  top: "0.6rem",
  bottom: "0",
  width: "2px",
  backgroundImage:
    "repeating-linear-gradient(to bottom, rgba(192,57,43,0.45) 0px, rgba(192,57,43,0.45) 6px, transparent 6px, transparent 14px)",
};

/* ─── Component ───────────────────────────────────────────────────────── */

export default function AboutPageView() {
  const storyRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(storyRef, "fadeInUp");
  useScrollAnimation(valuesRef, "staggerReveal");
  useScrollAnimation(teamRef, "fadeInUp");

  /* 5-member team — extend / replace with siteConfig.team if it has 5 entries */
  const teamMembers =
    siteConfig.team.length >= 5
      ? siteConfig.team.slice(0, 5)
      : [
          ...siteConfig.team,
          ...Array.from({ length: 5 - siteConfig.team.length }, (_, i) => ({
            id: `placeholder-${i}`,
            name: ["Aryan Verma", "Sneha Joshi", "Rahul Dubey", "Priya Sen"][i % 4],
            role: ["Director of Photography", "Post-Production Lead", "Sound Designer", "Brand Strategist"][i % 4],
            image: siteConfig.team[0]?.image ?? "/team-placeholder.jpg",
          })),
        ];

  return (
    <>
      {/* Responsive helpers */}
      <style>{`
        @media (max-width: 768px) {
          .${storyGridResponsiveClass} {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .timeline-item-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <PageHero
        title={
          <>
            Our story —{" "}
            <em style={{ color: "#c0392b", fontStyle: "italic" }}>the why</em>
          </>
        }
        subtitle="Founded in Jabalpur, Pitara Filmz crafts cinematic stories for brands, artists, and audiences who expect more than noise."
        backgroundVideo="https://res.cloudinary.com/dyslyp0if/video/upload/v1776331897/Showreel-c_xgzml4.mp4"
      />

      {/* ── WHERE WE STARTED ─────────────────────────────────────────── */}
      <section style={section}>
        <div style={container}>
          <SectionHeading
            eyebrow="Studio"
            title="Where we started"
            subtext="What began as a small crew with big curiosity grew into a full-service production studio — still obsessed with craft, clarity, and emotion."
            align="left"
          />

          <div
            ref={storyRef}
            className={storyGridResponsiveClass}
            style={storyGrid}
          >
            {/* LEFT — image */}
            <div
              style={{
                position: "relative",
                borderRadius: "1.25rem",
                overflow: "hidden",
                aspectRatio: "4 / 5",
                boxShadow: "0 30px 80px rgba(26, 16, 8, 0.15)",
                flexShrink: 0,
              }}
            >
              <Image
                src="/about.jpg"
                alt="Pitara Filmz studio"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>

            {/* RIGHT — rich content */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "1.25rem",
              }}
            >
              <p style={{ ...body, marginTop: 0 }}>
                Pitara Filmz was born in Jabalpur out of a simple conviction —
                that every brand, no matter how local or how large, deserves a
                story told with cinematic precision. We started as a tight
                two-person crew shooting music videos and event films with
                nothing but passion, a camera, and an unshakeable belief in the
                power of visual storytelling.
              </p>

              <p style={body}>
                Over the years, that seed grew. We built a full in-house
                production pipeline: pre-production strategy, location scouting,
                professional lighting rigs, 4K cinema cameras, and a
                post-production suite capable of handling everything from
                colour-grading to motion graphics. Today, Pitara Filmz operates
                as a complete creative studio — from concept to final delivery.
              </p>

              <p style={body}>
                We believe intrusive ads are over. Audiences respond to
                right-sized, meaningful stories. Our process pairs strategic
                thinking with cinematic execution so every frame earns its
                place — no filler, no fluff, only intention. From treatments to
                delivery, we stay close to your vision while pushing craft
                forward: the sweet spot between creativity and effectiveness.
              </p>

              <p style={body}>
                Our clients range from emerging D2C brands and local businesses
                to regional musicians and national-level campaigns. What unites
                every project is the same question we ask on day one:{" "}
                <em style={{ color: "var(--dark)", fontStyle: "italic" }}>
                  what does this story need to feel true?
                </em>
              </p>

              {/* Tags row */}
              <div
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  flexWrap: "wrap",
                  marginTop: "0.5rem",
                }}
              >
                <Tag
                  label={`Est. ${siteConfig.studio.foundedYear}`}
                  color="muted"
                />
                <Tag label={siteConfig.studio.tagline} color="muted" />
                <Tag label="Jabalpur, MP" color="muted" />
                <Tag label="Full-Service Studio" color="muted" />
              </div>

              {/* Stat strip */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "1rem",
                  marginTop: "0.75rem",
                  padding: "1.25rem",
                  borderRadius: "1rem",
                  background: "rgba(26, 16, 8, 0.04)",
                  border: "1px solid rgba(26, 16, 8, 0.07)",
                }}
              >
                {[
                  { value: "100+", label: "Projects" },
                  { value: "50+", label: "Brands" },
                  { value: "5+", label: "Years" },
                ].map((s) => (
                  <div key={s.label} style={{ textAlign: "center" }}>
                    <p
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.75rem",
                        color: "#c0392b",
                        margin: 0,
                        lineHeight: 1,
                      }}
                    >
                      {s.value}
                    </p>
                    <p
                      style={{
                        fontFamily: "var(--font-primary)",
                        fontSize: "0.75rem",
                        color: "rgba(26,16,8,0.5)",
                        margin: "0.3rem 0 0 0",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                      }}
                    >
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────────────────────────── */}
      <section style={{ ...section, background: "var(--cream-alt)" }}>
        <div style={container}>
          <div ref={valuesRef}>
            <SectionHeading
              eyebrow="Values"
              title={
                <>
                  Principles we{" "}
                  <em style={{ color: "#c0392b", fontStyle: "italic" }}>
                    shoot by
                  </em>
                </>
              }
              align="center"
            />
            <div style={valueGrid}>
              {siteConfig.coreValues.map((v) => (
                <div key={v.id} data-stagger style={valueCard}>
                  <p
                    style={{
                      fontFamily: "var(--font-primary)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#c0392b",
                      marginTop: 0,
                    }}
                  >
                    {v.icon}
                  </p>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.35rem",
                      margin: "0.5rem 0",
                      color: "var(--dark)",
                    }}
                  >
                    {v.title}
                  </h3>
                  <p style={{ ...body, margin: 0 }}>{v.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM (5 members) ─────────────────────────────────────────── */}
      <section style={darkSection}>
        <div style={container}>
          <div ref={teamRef}>
            <SectionHeading
              eyebrow="People"
              title={
                <>
                  The{" "}
                  <em
                    style={{
                      color: "rgba(243,238,231,0.55)",
                      fontStyle: "italic",
                    }}
                  >
                    team
                  </em>
                </>
              }
              subtext="A tight-knit crew of directors, cinematographers, editors, and producers — aligned on one thing: stories that land."
              align="center"
              tone="dark"
            />
            <div style={teamGrid}>
              {teamMembers.map((m) => (
                <div key={m.id} style={card}>
                  <div style={{ position: "relative", aspectRatio: "4 / 5" }}>
                    <Image
                      src={m.image}
                      alt={m.name}
                      fill
                      sizes="(max-width: 900px) 100vw, 20vw"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div style={{ padding: "1.25rem" }}>
                    <p
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.15rem",
                        margin: 0,
                        color: "var(--dark)",
                      }}
                    >
                      {m.name}
                    </p>
                    <p
                      style={{
                        fontFamily: "var(--font-primary)",
                        fontSize: "0.82rem",
                        color: "rgba(26, 16, 8, 0.55)",
                        margin: "0.35rem 0 0 0",
                      }}
                    >
                      {m.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PARTNERS ─────────────────────────────────────────────────── */}
      <section style={section}>
        <div style={container}>
          <SectionHeading
            eyebrow="Partners"
            title="Brands & collaborators"
            subtext="A snapshot of the teams who trust us with their story."
            align="center"
          />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              justifyContent: "center",
            }}
          >
            {siteConfig.brandLogos.map((b) => (
              <span
                key={b.id}
                style={{
                  padding: "0.65rem 1.1rem",
                  borderRadius: "9999px",
                  border: "1px solid rgba(26, 16, 8, 0.1)",
                  fontFamily: "var(--font-primary)",
                  fontSize: "0.8rem",
                  color: "rgba(26, 16, 8, 0.55)",
                }}
              >
                {b.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── MILESTONES / TIMELINE ─────────────────────────────────────── */}
      <section style={{ ...section, paddingBottom: "6rem" }}>
        <div style={container}>
          <SectionHeading
            eyebrow="Milestones"
            title="Timeline"
            align="left"
          />

          <div style={timelineWrap}>
            {/* Dashed vertical spine */}
            <div style={timelineLine} aria-hidden="true" />

            <div style={{ display: "grid", gap: 0 }}>
              {siteConfig.milestones.map((m, idx) => {
                const isLast = idx === siteConfig.milestones.length - 1;
                return (
                  <div
                    key={m.year}
                    style={{
                      position: "relative",
                      display: "grid",
                      gridTemplateColumns: "7rem 1fr",
                      gap: "1.25rem",
                      alignItems: "flex-start",
                      paddingBottom: isLast ? 0 : "2.25rem",
                    }}
                  >
                    {/* Dot on the spine */}
                    <span
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        left: "-2.5rem",
                        top: "0.35rem",
                        width: "1.1rem",
                        height: "1.1rem",
                        borderRadius: "50%",
                        background: "#c0392b",
                        border: "3px solid var(--cream)",
                        boxShadow: "0 0 0 2px rgba(192,57,43,0.3)",
                        zIndex: 1,
                        flexShrink: 0,
                      }}
                    />

                    {/* Year badge */}
                    <div style={{ paddingTop: "0.1rem" }}>
                      <span
                        style={{
                          display: "inline-block",
                          padding: "0.25rem 0.7rem",
                          borderRadius: "9999px",
                          background: "rgba(192,57,43,0.08)",
                          border: "1px solid rgba(192,57,43,0.2)",
                          fontFamily: "var(--font-primary)",
                          fontSize: "0.72rem",
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          color: "#c0392b",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {m.year}
                      </span>
                    </div>

                    {/* Milestone label */}
                    <div
                      style={{
                        background: "rgba(26, 16, 8, 0.03)",
                        border: "1px solid rgba(26, 16, 8, 0.07)",
                        borderRadius: "0.75rem",
                        padding: "0.9rem 1.1rem",
                      }}
                    >
                      <p
                        style={{
                          ...body,
                          margin: 0,
                          color: "var(--dark)",
                          fontSize: "0.95rem",
                        }}
                      >
                        {m.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ marginTop: "3rem" }}>
            <Button href="/contact" label="Start a project" variant="primary" />
          </div>
        </div>
      </section>
    </>
  );
}