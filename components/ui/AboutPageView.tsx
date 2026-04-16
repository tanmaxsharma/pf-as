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

const storyGrid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "2.5rem",
  alignItems: "center",
};

const body: CSSProperties = {
  fontFamily: "var(--font-primary)",
  fontSize: "1rem",
  lineHeight: 1.75,
  color: "rgba(26, 16, 8, 0.62)",
};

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

const teamGrid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "1.5rem",
};

const card: CSSProperties = {
  borderRadius: "1rem",
  overflow: "hidden",
  background: "var(--cream-alt)",
  border: "1px solid rgba(26, 16, 8, 0.06)",
};

const timeline: CSSProperties = {
  display: "grid",
  gap: "1.25rem",
  borderLeft: "2px solid rgba(243, 238, 231, 0.12)",
  paddingLeft: "1.5rem",
};

export default function AboutPageView() {
  const storyRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(storyRef, "fadeInUp");
  useScrollAnimation(valuesRef, "staggerReveal");
  useScrollAnimation(teamRef, "fadeInUp");

  return (
    <>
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

      <section style={section}>
        <div style={container}>
          <SectionHeading
            eyebrow="Studio"
            title="Where we started"
            subtext="What began as a small crew with big curiosity grew into a full-service production studio — still obsessed with craft, clarity, and emotion."
            align="left"
          />
          <div ref={storyRef} style={storyGrid}>
            <div
              style={{
                position: "relative",
                borderRadius: "1rem",
                overflow: "hidden",
                aspectRatio: "4 / 5",
                boxShadow: "0 30px 80px rgba(26, 16, 8, 0.15)",
              }}
            >
              <Image
                src="/about.jpg"
                alt="Pitara Filmz studio"
                fill
                sizes="(max-width: 900px) 100vw, 420px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div style={body}>
              <p style={{ marginTop: 0 }}>
                We believe intrusive ads are over — audiences respond to
                right-sized, meaningful stories. Our process pairs strategic
                thinking with cinematic execution so every frame earns its
                place.
              </p>
              <p>
                From treatments to delivery, we stay close to your vision while
                pushing craft forward — the sweet spot between creativity and
                effectiveness.
              </p>
              <div
                style={{
                  marginTop: "1.5rem",
                  display: "flex",
                  gap: "0.75rem",
                  flexWrap: "wrap",
                }}
              >
                <Tag
                  label={`Est. ${siteConfig.studio.foundedYear}`}
                  color="muted"
                />
                <Tag label={siteConfig.studio.tagline} color="muted" />
              </div>
            </div>
          </div>
        </div>
      </section>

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
              {siteConfig.team.map((m) => (
                <div key={m.id} style={card}>
                  <div style={{ position: "relative", aspectRatio: "4 / 5" }}>
                    <Image
                      src={m.image}
                      alt={m.name}
                      fill
                      sizes="(max-width: 900px) 100vw, 320px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div style={{ padding: "1.25rem" }}>
                    <p
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.2rem",
                        margin: 0,
                        color: "var(--light)",
                      }}
                    >
                      {m.name}
                    </p>
                    <p
                      style={{
                        fontFamily: "var(--font-primary)",
                        fontSize: "0.85rem",
                        color: "rgba(243,238,231,0.45)",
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

      <section style={{ ...section, paddingBottom: "6rem" }}>
        <div style={container}>
          <SectionHeading eyebrow="Milestones" title="Timeline" align="left" />
          <div style={timeline}>
            {siteConfig.milestones.map((m) => (
              <div key={m.year}>
                <p
                  style={{
                    fontFamily: "var(--font-primary)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#c0392b",
                    margin: 0,
                  }}
                >
                  {m.year}
                </p>
                <p
                  style={{
                    ...body,
                    margin: "0.35rem 0 0 0",
                    color: "var(--dark)",
                  }}
                >
                  {m.label}
                </p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "2rem" }}>
            <Button href="/contact" label="Start a project" variant="primary" />
          </div>
        </div>
      </section>
    </>
  );
}
