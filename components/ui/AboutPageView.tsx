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

const container: CSSProperties = {
  maxWidth: "80rem",
  margin: "0 auto",
};

const body: CSSProperties = {
  fontFamily: "var(--font-primary)",
  fontSize: "1rem",
  lineHeight: 1.8,
  color: "rgba(26, 16, 8, 0.65)",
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

/* ─── Cloudinary image URLs ───────────────────────────────────────────── */

/**
 * DESKTOP — 42% column width, portrait frame (3:4)
 * c_fill + g_face auto-centers on Ashish's face from the 16:9 BTS shot
 */
const FOUNDER_IMG_DESKTOP =
  "https://res.cloudinary.com/dyslyp0if/image/upload/v1776537223/Founder_jlbnh3.jpg";

/**
 * MOBILE — full-width stacked view, tall portrait (2:3)
 * Tighter crop + higher g_face gravity so subject fills the frame better
 * on narrow screens. Swap this URL to any other Cloudinary image if desired.
 */
const FOUNDER_IMG_MOBILE =
  "https://res.cloudinary.com/dyslyp0if/image/upload/v1776537223/Founder_jlbnh3.jpg";

/* ─── Component ───────────────────────────────────────────────────────── */

export default function AboutPageView() {
  const storyRef   = useRef<HTMLDivElement>(null);
  const valuesRef  = useRef<HTMLDivElement>(null);
  const founderRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(storyRef,   "fadeInUp");
  useScrollAnimation(valuesRef,  "staggerReveal");
  useScrollAnimation(founderRef, "fadeInUp");

  return (
    <>
      <style>{`

        /* ── Story grid ──────────────────────────────────────────── */
        .story-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }
        @media (max-width: 768px) {
          .story-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }

        /* ── Founder row ─────────────────────────────────────────── */
        /*
          flex + align-items:stretch → both cols always equal height.
          Image col has no fixed height, stretches to match content col.
        */
        .founder-row {
          display: flex;
          flex-direction: row;
          align-items: stretch;
          border-radius: 1.25rem;
          overflow: hidden;
          border: 1px solid rgba(26,16,8,0.08);
          box-shadow: 0 20px 60px rgba(26,16,8,0.09);
        }
        .founder-image-col {
          position: relative;
          flex: 0 0 42%;
          /* No height/aspect-ratio — stretches with content */
        }
        .founder-content-col {
          flex: 1 1 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 1.25rem;
          padding: 3rem 3.25rem;
          background: rgba(243, 238, 231, 0.45);
        }

        /* ── Desktop image: shown on ≥641px ─────────────────────── */
        .founder-img-desktop { display: block; }
        .founder-img-mobile  { display: none;  }

        /* ── Mobile: stack + swap image ─────────────────────────── */
        @media (max-width: 640px) {
          .founder-row          { flex-direction: column; }
          .founder-image-col    {
            flex: none;
            width: 100%;
            /* 2:3 portrait aspect on mobile */
            aspect-ratio: 2 / 3;
            max-height: 480px;
          }
          .founder-content-col  { padding: 2rem 1.5rem; gap: 1rem; }

          /* Swap images */
          .founder-img-desktop  { display: none;  }
          .founder-img-mobile   { display: block; }
        }

        /* ── Tablet tweaks ───────────────────────────────────────── */
        @media (max-width: 900px) and (min-width: 641px) {
          .founder-content-col { padding: 2.25rem 2rem; gap: 1rem; }
          .founder-image-col   { flex: 0 0 44%; }
        }

        /* ── Accent line ─────────────────────────────────────────── */
        @keyframes lineIn {
          from { transform: scaleX(0); opacity: 0; }
          to   { transform: scaleX(1); opacity: 1; }
        }
        .founder-accent {
          display: block;
          height: 2px;
          width: 3rem;
          border-radius: 999px;
          background: linear-gradient(90deg, #c0392b 0%, rgba(192,57,43,0.15) 100%);
          transform-origin: left;
          animation: lineIn 0.6s ease forwards;
          margin: 0.6rem 0 0.85rem 0;
        }

        /* ── Meta pills ──────────────────────────────────────────── */
        .founder-pills { display: flex; flex-wrap: wrap; gap: 0.45rem; }
        .founder-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.32rem;
          font-family: var(--font-primary);
          font-size: 0.72rem;
          color: rgba(26,16,8,0.52);
          padding: 0.28rem 0.7rem;
          background: rgba(26,16,8,0.04);
          border: 1px solid rgba(26,16,8,0.08);
          border-radius: 999px;
        }

        /* ── Stats strip ─────────────────────────────────────────── */
        .stat-strip {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-radius: 1rem;
          overflow: hidden;
          border: 1px solid rgba(26,16,8,0.08);
        }
        .stat-cell {
          padding: 1.1rem 0.5rem;
          text-align: center;
          background: rgba(26,16,8,0.03);
        }
        .stat-cell + .stat-cell { border-left: 1px solid rgba(26,16,8,0.08); }
        @media (max-width: 380px) {
          .stat-strip { grid-template-columns: 1fr; }
          .stat-cell + .stat-cell { border-left: none; border-top: 1px solid rgba(26,16,8,0.08); }
        }
      `}</style>

      <PageHero
        title={
          <>
            Our story —{" "}
            <em style={{ color: "#c0392b", fontStyle: "italic" }}>the why</em>
          </>
        }
        subtitle="Founded in Jabalpur, M.P, Pitara Filmz crafts cinematic stories for brands, artists, and audiences who expect more than noise."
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

          <div ref={storyRef} className="story-grid" style={{ marginTop: "2.5rem" }}>

            {/* Image */}
            <div style={{
              position: "relative",
              borderRadius: "1.25rem",
              overflow: "hidden",
              aspectRatio: "4 / 5",
              boxShadow: "0 30px 80px rgba(26,16,8,0.15)",
            }}>
              <Image
                src="https://res.cloudinary.com/dyslyp0if/image/upload/v1776537640/14_ytftin.jpg"
                alt="Pitara Filmz studio"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
                priority
              />
            </div>

            {/* Content */}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "1.25rem" }}>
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
                place — no filler, no fluff, only intention.
              </p>
              <p style={body}>
                Our clients range from emerging D2C brands and local businesses
                to regional musicians and national-level campaigns. What unites
                every project is the same question we ask on day one:{" "}
                <em style={{ color: "var(--dark)", fontStyle: "italic" }}>
                  what does this story need to feel true?
                </em>
              </p>

              {/* Tags */}
              <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
                <Tag label={`Est. ${siteConfig.studio.foundedYear}`} color="muted" />
                <Tag label={siteConfig.studio.tagline}              color="muted" />
                <Tag label="Jabalpur, MP"                           color="muted" />
                <Tag label="Full-Service Studio"                    color="muted" />
              </div>

              {/* Stats */}
              <div className="stat-strip">
                {[
                  { value: "100+", label: "Projects" },
                  { value: "50+",  label: "Brands"   },
                  { value: "5+",   label: "Years"    },
                ].map((s) => (
                  <div key={s.label} className="stat-cell">
                    <p style={{ fontFamily: "var(--font-display)", fontSize: "1.7rem", color: "#c0392b", margin: 0, lineHeight: 1 }}>
                      {s.value}
                    </p>
                    <p style={{ fontFamily: "var(--font-primary)", fontSize: "0.68rem", color: "rgba(26,16,8,0.45)", margin: "0.3rem 0 0", textTransform: "uppercase", letterSpacing: "0.12em" }}>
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
                  <em style={{ color: "#c0392b", fontStyle: "italic" }}>shoot by</em>
                </>
              }
              align="center"
            />
            <div style={valueGrid}>
              {siteConfig.coreValues.map((v) => (
                <div key={v.id} data-stagger style={valueCard}>
                  <p style={{ fontFamily: "var(--font-primary)", fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#c0392b", marginTop: 0 }}>
                    {v.icon}
                  </p>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", margin: "0.5rem 0", color: "var(--dark)" }}>
                    {v.title}
                  </h3>
                  <p style={{ ...body, margin: 0 }}>{v.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOUNDER — light cream theme ──────────────────────────────── */}
      <section style={section}>
        <div style={container}>

          {/* Eyebrow */}
          <div style={{ marginBottom: "2.25rem" }}>
            <span style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              fontFamily: "var(--font-primary)",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(26,16,8,0.45)",
            }}>
              <span style={{ display: "block", width: "2rem", height: "1px", background: "rgba(26,16,8,0.2)" }} />
              Founder
              <span style={{ display: "block", width: "2rem", height: "1px", background: "rgba(26,16,8,0.2)" }} />
            </span>
          </div>

          {/* Founder card */}
          <div ref={founderRef} className="founder-row">

            {/* ── Image column ──
                Two separate <Image> components:
                  • .founder-img-desktop — shown ≥641px (3:4 portrait, face-crop)
                  • .founder-img-mobile  — shown ≤640px  (2:3 taller portrait, tighter crop)
                CSS toggles display:block/none via media query.
                Both use Next/Image fill inside the same positioned container.
            */}
            <div className="founder-image-col">

              {/* Desktop image (3:4) */}
              <div className="founder-img-desktop" style={{ position: "absolute", inset: 0 }}>
                <Image
                  src={FOUNDER_IMG_DESKTOP}
                  alt="Ashish Shrivastava — Founder, Pitara Filmz"
                  fill
                  sizes="42vw"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>

              {/* Mobile image (2:3 — tighter, taller portrait) */}
              <div className="founder-img-mobile" style={{ position: "absolute", inset: 0 }}>
                <Image
                  src={FOUNDER_IMG_MOBILE}
                  alt="Ashish Shrivastava — Founder, Pitara Filmz"
                  fill
                  sizes="100vw"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>

              {/* Subtle bottom vignette */}
              <div aria-hidden style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(26,16,8,0.15) 0%, transparent 45%)",
                pointerEvents: "none",
                zIndex: 1,
              }} />
            </div>

            {/* ── Content column ── */}
            <div className="founder-content-col">

              {/* Designation + name */}
              <div>
                <p style={{
                  fontFamily: "var(--font-primary)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#c0392b",
                  margin: 0,
                }}>
                  Founder &amp; Creative Director
                </p>
                <h2 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.65rem, 3vw, 2.4rem)",
                  color: "var(--dark)",
                  margin: "0.45rem 0 0",
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                }}>
                  Ashish Shrivastava
                </h2>
                <span className="founder-accent" />
                <p style={{
                  fontFamily: "var(--font-primary)",
                  fontSize: "0.8rem",
                  color: "rgba(26,16,8,0.42)",
                  margin: 0,
                }}>
                  Pitara Filmz — Jabalpur, Madhya Pradesh
                </p>
              </div>

              {/* Pull quote */}
              <blockquote style={{
                margin: 0,
                padding: "1rem 1.2rem",
                borderLeft: "2px solid rgba(192,57,43,0.45)",
                background: "rgba(26,16,8,0.03)",
                borderRadius: "0 0.65rem 0.65rem 0",
              }}>
                <p style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(0.88rem, 1.4vw, 1.02rem)",
                  color: "rgba(26,16,8,0.7)",
                  lineHeight: 1.72,
                  margin: 0,
                  fontStyle: "italic",
                }}>
                  "I started Pitara Filmz because I believed Jabalpur, M.P deserved
                  a studio that didn't settle — one that brought the same rigour
                  to a local brand film as to a national campaign."
                </p>
              </blockquote>

              {/* Bio */}
              <p style={{ ...body, fontSize: "0.93rem", margin: 0 }}>
                Ashish leads every creative decision at Pitara Filmz — from the
                initial treatment to final colour grade. With a background in
                direction and cinematography, he has spent over five years
                building a studio known for cinematic precision and strategic
                storytelling across Central India.
              </p>

              {/* Meta pills */}
              <div className="founder-pills">
                {[
                  { icon: "📍", text: "Jabalpur, MP" },
                  { icon: "🎬", text: "Direction & Cinematography" },
                  { icon: "📅", text: `Est. ${siteConfig.studio.foundedYear}` },
                  { icon: "🎯", text: "100+ Projects" },
                ].map((m) => (
                  <span key={m.text} className="founder-pill">
                    <span aria-hidden>{m.icon}</span>
                    {m.text}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div style={{ marginTop: "0.25rem" }}>
                <Button href="/contact" label="Start a project" variant="primary" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}