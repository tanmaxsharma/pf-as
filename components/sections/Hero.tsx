"use client";

/* ─── Brand logos data ─── */
const brandLogos = [
  { src: "/tseries.jpg", alt: "T-Series" },
  { src: "/saregama.png", alt: "Saregama" },
  { src: "/tseries.jpg", alt: "T-Series" },
  { src: "/saregama.png", alt: "Saregama" },
  { src: "/tseries.jpg", alt: "T-Series" },
  { src: "/saregama.png", alt: "Saregama" },
  { src: "/tseries.jpg", alt: "T-Series" },
  { src: "/saregama.png", alt: "Saregama" },
];

/* ─── Shared marquee strip (used on all breakpoints) ─── */
function BrandsStrip({ compact = false }: { compact?: boolean }) {
  const items = [...brandLogos, ...brandLogos, ...brandLogos];

  return (
    <div
      className="flex items-stretch overflow-hidden bg-[var(--dark)]"
      style={{
        borderRadius: compact
          ? "clamp(12px,2vw,16px)"
          : "clamp(14px,1.5vw,20px)",
        minHeight: compact ? "clamp(54px,10vw,70px)" : "clamp(80px,7vw,104px)",
      }}
    >
      {/* Label */}
      <div
        className="flex-shrink-0 flex flex-col justify-center"
        style={{ padding: compact ? "0.75rem 1rem" : "1.25rem 2.5rem" }}
      >
        <p
          className="font-[var(--font-primary)] leading-tight m-0"
          style={{
            fontSize: compact
              ? "clamp(9px,2.2vw,11px)"
              : "clamp(11px,1vw,13px)",
            color: "rgba(243,238,231,0.45)",
            whiteSpace: "nowrap",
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
      <div className="flex-shrink-0 w-px self-stretch bg-[rgba(243,238,231,0.1)]" />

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
              className="flex items-center justify-center h-full border-r border-[rgba(243,238,231,0.07)]"
              style={{
                padding: compact
                  ? "0 clamp(0.75rem,3vw,1.25rem)"
                  : "0 clamp(1.25rem,3vw,3rem)",
              }}
            >
              <img
                src={logo.src}
                alt={logo.alt}
                draggable={false}
                className="w-auto object-contain opacity-75 hover:opacity-100 transition-opacity duration-300"
                style={{
                  height: compact
                    ? "clamp(20px,4.5vw,34px)"
                    : "clamp(30px,3.2vw,48px)",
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
          animation: brandsMarquee 26s linear infinite;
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
          width: clamp(30px, 5vw, 70px);
        }
        .brands-fade-l {
          left: 0;
          background: linear-gradient(to right, #1a1008, transparent);
        }
        .brands-fade-r {
          right: 0;
          background: linear-gradient(to left, #1a1008, transparent);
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
              // 👉 Cloudinary video URL
              src="https://res.cloudinary.com/dyslyp0if/video/upload/v1776331897/Showreel-c_xgzml4.mp4"
              // 👉 Cloudinary thumbnail image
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

          {/* Video — fills all space between eyebrow and brands */}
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
