"use client";

const brandLogos = [
  {
    src: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776407937/1_lbez6g.png",
    alt: "T-Series",
  },
  {
    src: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776409382/6_a1tpun.png",
    alt: "Saregama",
  },
  {
    src: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776407937/2_hvyzeh.png",
    alt: "T-Series",
  },
  {
    src: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776407937/3_scejfw.png",
    alt: "Saregama",
  },
  {
    src: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776407937/4_mtjcs9.png",
    alt: "T-Series",
  },
  {
    src: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776407937/5_va9bvu.png",
    alt: "Saregama",
  },
];

/* ─── Shared marquee strip (used on all breakpoints) ─── */
function BrandsStrip({ compact = false }: { compact?: boolean }) {
  const items = [...brandLogos, ...brandLogos, ...brandLogos];

  return (
    <div
      className="flex items-stretch overflow-hidden bg-[var(--cream)]"
      style={{
        borderRadius: compact
          ? "clamp(14px,2vw,18px)"
          : "clamp(16px,1.5vw,24px)",
        minHeight: compact ? "clamp(64px,12vw,84px)" : "clamp(96px,8vw,124px)",
        boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.05)",
      }}
    >
      {/* Label */}
      <div
        className="flex-shrink-0 flex flex-col justify-center"
        style={{ padding: compact ? "0.875rem 1.125rem" : "1.5rem 2.75rem" }}
      >
        <p
          className="font-[var(--font-primary)] leading-snug m-0"
          style={{
            fontSize: compact
              ? "clamp(9px,2.2vw,11px)"
              : "clamp(11px,1vw,13px)",
            color: "rgba(17,17,17,0.5)",
            whiteSpace: "nowrap",
            letterSpacing: "0.02em",
            textTransform: "uppercase",
            fontWeight: 500,
          }}
        >
          {compact ? (
            <>
              Trusted by
              <br />
              world&apos;s most
              <br />
              exciting brands
            </>
          ) : (
            <>
              Trusted by world&apos;s
              <br />
              most exciting brands
            </>
          )}
        </p>
      </div>

      {/* Divider */}
      <div
        className="flex-shrink-0 self-stretch"
        style={{
          width: "1px",
          margin: compact ? "0.875rem 0" : "1.25rem 0",
          background: "rgba(0,0,0,0.1)",
        }}
      />

      {/* Marquee track */}
      <div className="flex-1 overflow-hidden relative min-w-0 brands-marquee-outer">
        <div
          className="flex items-center w-max h-full brands-marquee-inner"
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLDivElement).style.animationPlayState =
              "paused")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLDivElement).style.animationPlayState =
              "running")
          }
        >
          {items.map((logo, i) => (
            <div
              key={i}
              className="flex items-center justify-center h-full"
              style={{
                padding: compact
                  ? "0 clamp(1rem,3.5vw,1.5rem)"
                  : "0 clamp(2rem,3.5vw,4rem)",
                borderRight: "1px solid rgba(0,0,0,0.06)",
              }}
            >
              <img
                src={logo.src}
                alt={logo.alt}
                draggable={false}
                className="w-auto object-contain"
                style={{
                  height: compact
                    ? "clamp(32px,6vw,48px)"
                    : "clamp(44px,4.5vw,68px)",
                  transition: "transform 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLImageElement).style.transform =
                    "scale(1.06)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLImageElement).style.transform =
                    "scale(1)";
                }}
              />
            </div>
          ))}
        </div>

        {/* Fade edges */}
        <div className="brands-fade-l" />
        <div className="brands-fade-r" />
      </div>

      <style jsx>{`
        @keyframes brandsMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        .brands-marquee-inner {
          animation: brandsMarquee 28s linear infinite;
        }
        .brands-marquee-outer {
          position: relative;
        }
        .brands-fade-l,
        .brands-fade-r {
          position: absolute;
          top: 0;
          bottom: 0;
          pointer-events: none;
          z-index: 2;
          width: clamp(40px, 6vw, 80px);
        }
        .brands-fade-l {
          left: 0;
          background: linear-gradient(to right, var(--cream) 20%, transparent);
        }
        .brands-fade-r {
          right: 0;
          background: linear-gradient(to left, var(--cream) 20%, transparent);
        }
      `}</style>
    </div>
  );
}

/* ─── Main Hero component ─── */
export default function Hero() {
  return (
    <>
      {/* ════════════════════════════════
          DESKTOP (lg+): Full-screen hero
          Brands section renders BELOW as
          a normal scroll section
          ════════════════════════════════ */}
      <section
        className="hidden lg:flex flex-col bg-[var(--cream)] overflow-hidden"
        style={{ height: "100svh", paddingTop: "var(--nav-h)" }}
      >
        <div
          className="flex flex-col flex-1 w-full px-10"
          style={{
            paddingTop: "clamp(1rem,2vw,1.5rem)",
            paddingBottom: "clamp(1rem,2vw,2rem)",
          }}
        >
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-2.5 font-[var(--font-primary)] text-[11px] font-medium tracking-widest uppercase text-[rgba(26,16,8,0.45)] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-600 animate-pulse flex-shrink-0" />
            <span>Award-winning Video Production Studio</span>
          </div>

          {/* Video */}
          <div
            className="relative w-full flex-1 rounded-[2.5rem] overflow-hidden max-w-[90%] mx-auto"
            style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.22)" }}
          >
            <video
              className="absolute inset-0 w-full h-full object-cover transition duration-[1400ms] ease-out hover:scale-[1.03]"
              src="https://res.cloudinary.com/dyslyp0if/video/upload/v1776331897/Showreel-c_xgzml4.mp4"
              poster="https://res.cloudinary.com/dyslyp0if/image/upload/v1776332117/Showthumb_xm8bvy.png"
              autoPlay
              muted
              loop
              playsInline
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.3) 100%)",
              }}
            />
          </div>
        </div>
      </section>

      {/* Desktop Brands — separate scroll section */}
      <section className="hidden lg:block bg-[var(--cream)] py-5 lg:py-6">
        <div className="max-w-[1340px] mx-auto px-8 lg:px-10">
          <BrandsStrip compact={false} />
        </div>
      </section>

      {/* ════════════════════════════════
          MOBILE + TABLET (<lg):
          Hero + Brands together, one screen
          ════════════════════════════════ */}
      <section
        className="flex lg:hidden flex-col bg-[var(--cream)] overflow-hidden"
        style={{ height: "100svh", paddingTop: "var(--nav-h)" }}
      >
        <div
          className="flex flex-col flex-1 w-full px-4 sm:px-6"
          style={{
            paddingTop: "clamp(0.5rem,2vw,0.875rem)",
            paddingBottom: "clamp(0.75rem,2vw,1.25rem)",
            gap: "clamp(0.5rem,1.5vw,0.875rem)",
          }}
        >
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-2 font-[var(--font-primary)] text-[10px] sm:text-[11px] font-medium tracking-widest uppercase text-[rgba(26,16,8,0.45)]">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-600 animate-pulse flex-shrink-0" />
            <span>Award-winning Video Production Studio</span>
          </div>

          {/* Video */}
          <div
            className="relative w-full flex-1 rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden"
            style={{ boxShadow: "0 16px 50px rgba(0,0,0,0.2)" }}
          >
            <video
              className="absolute inset-0 w-full h-full object-cover"
              src="https://res.cloudinary.com/dyslyp0if/video/upload/v1776331897/Showreel-c_xgzml4.mp4"
              poster="https://res.cloudinary.com/dyslyp0if/image/upload/v1776332117/Showthumb_xm8bvy.png"
              autoPlay
              muted
              loop
              playsInline
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.3) 100%)",
              }}
            />
          </div>

          {/* Brands strip — compact, pinned at bottom */}
          <div className="flex-shrink-0">
            <BrandsStrip compact={true} />
          </div>
        </div>
      </section>
    </>
  );
}
