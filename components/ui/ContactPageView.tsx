"use client";

import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { siteConfig } from "@/constants/site.config";
import type { ContactFormData } from "@/types";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import PageHero from "@/components/ui/PageHero";

// ─── Tokens ───────────────────────────────────────────────────────────────────
const ACCENT = "#c0392b";
const DARK = "var(--dark, #1a1008)";
const LIGHT = "var(--light, #ffffff)";
const CREAM = "var(--cream, #f7f4f0)";

// ─── Styles ───────────────────────────────────────────────────────────────────
const section: CSSProperties = {
  padding: "5rem 1.5rem 7rem",
  background: CREAM,
};

const container: CSSProperties = {
  maxWidth: "82rem",
  margin: "0 auto",
};

const eyebrow: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.65rem",
  fontFamily: "var(--font-primary)",
  fontSize: "0.65rem",
  fontWeight: 700,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
  color: ACCENT,
  marginBottom: "1.25rem",
};

const grid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
  gap: "3rem",
  alignItems: "start",
};

// Left column
const sectionTitle: CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(2rem, 4vw, 3rem)",
  fontWeight: 700,
  color: DARK,
  lineHeight: 1.15,
  letterSpacing: "-0.02em",
  marginBottom: "1rem",
  marginTop: 0,
};

const sectionSub: CSSProperties = {
  fontFamily: "var(--font-primary)",
  fontSize: "0.95rem",
  lineHeight: 1.75,
  color: "rgba(26,16,8,0.58)",
  maxWidth: "28rem",
  marginBottom: "2.25rem",
  marginTop: 0,
};

const contactInfoGrid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "1.5rem 2rem",
  marginBottom: "2rem",
};

const infoItem: CSSProperties = { display: "flex", gap: "0.75rem", alignItems: "flex-start" };

const iconWrap: CSSProperties = {
  width: "32px",
  height: "32px",
  borderRadius: "8px",
  background: `${ACCENT}14`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  marginTop: "2px",
};

const infoLabel: CSSProperties = {
  fontFamily: "var(--font-primary)",
  fontSize: "0.68rem",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "rgba(26,16,8,0.45)",
  marginBottom: "0.2rem",
};

const infoValue: CSSProperties = {
  fontFamily: "var(--font-primary)",
  fontSize: "0.92rem",
  fontWeight: 600,
  color: DARK,
  display: "block",
  textDecoration: "none",
  transition: "color 0.2s",
};

const infoSub: CSSProperties = {
  fontFamily: "var(--font-primary)",
  fontSize: "0.75rem",
  color: "rgba(26,16,8,0.5)",
  marginTop: "0.1rem",
};

const mapWrap: CSSProperties = {
  borderRadius: "1.25rem",
  overflow: "hidden",
  border: "1px solid rgba(26,16,8,0.07)",
  marginBottom: "1.75rem",
};

const socialRow: CSSProperties = {
  display: "flex",
  gap: "0.65rem",
  flexWrap: "wrap",
};

const socialBtn: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "0.4rem",
  padding: "0.5rem 0.9rem",
  borderRadius: "100px",
  border: "1.5px solid rgba(26,16,8,0.12)",
  fontFamily: "var(--font-primary)",
  fontSize: "0.72rem",
  fontWeight: 700,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: DARK,
  textDecoration: "none",
  background: LIGHT,
  transition: "border-color 0.2s, color 0.2s, background 0.2s",
  cursor: "pointer",
};

// Right form card
const card: CSSProperties = {
  background: LIGHT,
  borderRadius: "1.75rem",
  padding: "2.5rem",
  border: "1px solid rgba(26,16,8,0.06)",
  boxShadow: "0 32px 72px rgba(26,16,8,0.09)",
};

const fieldLabel: CSSProperties = {
  fontFamily: "var(--font-primary)",
  fontSize: "0.67rem",
  fontWeight: 700,
  letterSpacing: "0.13em",
  textTransform: "uppercase",
  color: "rgba(26,16,8,0.55)",
  marginBottom: "0.45rem",
  display: "block",
};

const baseInput: CSSProperties = {
  width: "100%",
  padding: "0.9rem 1.05rem",
  borderRadius: "0.9rem",
  background: CREAM,
  fontFamily: "var(--font-primary)",
  fontSize: "0.93rem",
  color: DARK,
  outline: "none",
  boxSizing: "border-box",
  marginBottom: "1.15rem",
  transition: "border-color 0.2s",
};

const errorStyle: CSSProperties = {
  fontFamily: "var(--font-primary)",
  fontSize: "0.75rem",
  color: ACCENT,
  marginTop: "-0.75rem",
  marginBottom: "0.85rem",
  display: "block",
};

const submitBtn: CSSProperties = {
  width: "100%",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.65rem",
  padding: "1rem 2rem",
  borderRadius: "100px",
  background: DARK,
  color: LIGHT,
  fontFamily: "var(--font-primary)",
  fontSize: "0.8rem",
  fontWeight: 700,
  letterSpacing: "0.13em",
  textTransform: "uppercase",
  border: "none",
  cursor: "pointer",
  transition: "background 0.25s, transform 0.15s",
  marginTop: "0.25rem",
};

// ─── Validation ───────────────────────────────────────────────────────────────
function validate(data: ContactFormData): Partial<Record<keyof ContactFormData, string>> {
  const e: Partial<Record<keyof ContactFormData, string>> = {};
  if (!data.firstName.trim()) e.firstName = "First name is required.";
  if (!data.lastName.trim()) e.lastName = "Last name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "Valid email required.";
  if (!data.phone.trim()) e.phone = "Phone number required.";
  if (!data.service) e.service = "Please select a service.";
  if (!data.message.trim() || data.message.trim().length < 10)
    e.message = "Message must be at least 10 characters.";
  return e;
}

// ─── Icon helpers ─────────────────────────────────────────────────────────────
function IconMail() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <polyline points="2,4 12,13 22,4" />
    </svg>
  );
}
function IconPhone() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 013.09 5.18 2 2 0 015.07 3h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L9.09 10.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}
function IconMap() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function IconClock() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12,6 12,12 16,14" />
    </svg>
  );
}
function IconArrow() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12,5 19,12 12,19" />
    </svg>
  );
}

// Social SVG icons
function SocialIcons({ id }: { id: string }) {
  switch (id) {
    case "instagram":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
          <polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
        </svg>
      );
    case "vimeo":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.5 6.5c-.2 4.5-3.1 9.5-8.7 15C6.3 26.9 2 22 2 17.2c0-2.2 1-4.5 3-6.8.7-.9 1.5-1.4 2.3-1.4.9 0 1.8.9 2.7 2.8.3.6.5 1.1.7 1.4 1-1.6 1.5-2.8 1.5-3.7 0-1.4-.7-2.1-2.2-2.1-.8 0-1.5.2-2.3.6C9 5.8 11 4 14 4c3.7 0 6.7 2.5 6.5 2.5z" />
        </svg>
      );
    default:
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0012 7v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
        </svg>
      );
  }
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function ContactPageView() {
  const formRef = useRef<HTMLDivElement>(null);
  useScrollAnimation(formRef, "fadeInUp", { start: "top 85%" });

  const [form, setForm] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    service: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [agreed, setAgreed] = useState(false);

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!agreed) return;
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length > 0) return;
    setStatus("submitting");
    try {
      // Ready for EmailJS / Next Route Handler / server action
      await new Promise((r) => setTimeout(r, 900));
      setStatus("success");
      setForm({ firstName: "", lastName: "", email: "", phone: "", message: "", service: "" });
      setAgreed(false);
    } catch {
      setStatus("error");
    }
  };

  const inputStyle = (field: keyof ContactFormData): CSSProperties => ({
    ...baseInput,
    border: errors[field] ? `2px solid ${ACCENT}` : "2px solid rgba(26,16,8,0.09)",
  });

  const contactDetails = [
    {
      icon: <IconMail />,
      label: "Email",
      sub: "We reply within 24 hours",
      value: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
    },
    {
      icon: <IconPhone />,
      label: "Phone",
      sub: "Weekdays, 9 AM – 6 PM IST",
      value: siteConfig.contact.phone,
      href: `tel:${siteConfig.contact.phoneTel}`,
    },
    {
      icon: <IconMap />,
      label: "Office",
      sub: "Jabalpur, Madhya Pradesh",
      value: "India",
      href: null,
    },
    {
      icon: <IconClock />,
      label: "Hours",
      sub: siteConfig.contact.businessHours,
      value: "Mon – Sat",
      href: null,
    },
  ];

  return (
    <>
      <PageHero
        title={
          <>
            Let&apos;s create —{" "}
            <em style={{ color: ACCENT, fontStyle: "italic" }}>together</em>
          </>
        }
        subtitle="Tell us about your brief, timeline, and ambition. We reply within 24 hours on business days."
      />

      <section style={section}>
        <div style={container}>
          {/* ── Grid ── */}
          <div style={grid}>

            {/* ── LEFT: Info + Map + Socials ─────────────────────────────── */}
            <div>
              <div style={eyebrow}>
                <span style={{ display: "block", width: "28px", height: "2px", background: ACCENT, borderRadius: "2px" }} />
                Contact Us
              </div>

              <h2 style={sectionTitle}>
                Studio &amp;{" "}
                <em style={{ fontStyle: "italic", color: "rgba(26,16,8,0.45)" }}>connect.</em>
              </h2>
              <p style={sectionSub}>
                Reach us directly or send a structured inquiry — same team, same craft, same passion for visual storytelling.
              </p>

              {/* Info grid */}
              <div style={contactInfoGrid}>
                {contactDetails.map((item) => (
                  <div key={item.label} style={infoItem}>
                    <div style={iconWrap}>{item.icon}</div>
                    <div>
                      <p style={{ ...infoLabel, margin: 0 }}>{item.label}</p>
                      {item.href ? (
                        <a href={item.href} style={infoValue}>
                          {item.value}
                        </a>
                      ) : (
                        <span style={infoValue}>{item.value}</span>
                      )}
                      <p style={{ ...infoSub, margin: 0 }}>{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div style={{ height: "1px", background: "rgba(26,16,8,0.08)", margin: "1.5rem 0" }} />

              {/* Social links */}
              <p style={{ ...infoLabel, margin: "0 0 0.85rem" }}>Follow our work</p>
              <div style={socialRow}>
                {siteConfig.social.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    style={socialBtn}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = ACCENT;
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = ACCENT;
                      (e.currentTarget as HTMLAnchorElement).style.background = `${ACCENT}08`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = DARK;
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(26,16,8,0.12)";
                      (e.currentTarget as HTMLAnchorElement).style.background = LIGHT;
                    }}
                  >
                    <SocialIcons id={s.id} />
                    {s.label}
                  </a>
                ))}
              </div>

              {/* Map */}
              <div style={{ ...mapWrap, marginTop: "2rem" }}>
                <iframe
                  title="Pitara Filmz on Google Maps"
                  src={siteConfig.contact.googleMapsEmbedUrl}
                  style={{
                    width: "100%",
                    height: "240px",
                    border: "none",
                    display: "block",
                    filter: "sepia(30%) contrast(1.1) brightness(0.85) saturate(0.75)",
                  }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* ── RIGHT: Lead Form ────────────────────────────────────────── */}
            <div ref={formRef} style={card}>
              <div style={eyebrow}>
                <span style={{ display: "block", width: "20px", height: "2px", background: ACCENT, borderRadius: "2px" }} />
                Send a Message
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.6rem",
                  fontWeight: 700,
                  color: DARK,
                  margin: "0 0 0.35rem",
                  letterSpacing: "-0.02em",
                }}
              >
                Tell us your vision
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-primary)",
                  fontSize: "0.88rem",
                  color: "rgba(26,16,8,0.55)",
                  margin: "0 0 1.85rem",
                  lineHeight: 1.65,
                }}
              >
                We&apos;ll reply to every inquiry — no project too big or small.
              </p>

              <form onSubmit={onSubmit} noValidate>
                {/* Name row */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                    gap: "0.85rem",
                  }}
                >
                  <div>
                    <label style={fieldLabel}>First name *</label>
                    <input
                      style={inputStyle("firstName")}
                      placeholder="Aryan"
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    />
                    {errors.firstName && <span style={errorStyle}>{errors.firstName}</span>}
                  </div>
                  <div>
                    <label style={fieldLabel}>Last name *</label>
                    <input
                      style={inputStyle("lastName")}
                      placeholder="Sharma"
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    />
                    {errors.lastName && <span style={errorStyle}>{errors.lastName}</span>}
                  </div>
                </div>

                {/* Email */}
                <label style={fieldLabel}>Email address *</label>
                <input
                  type="email"
                  style={inputStyle("email")}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                {errors.email && <span style={errorStyle}>{errors.email}</span>}

                {/* Phone */}
                <label style={fieldLabel}>Phone number *</label>
                <input
                  style={inputStyle("phone")}
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                {errors.phone && <span style={errorStyle}>{errors.phone}</span>}

                {/* Service */}
                <label style={fieldLabel}>Project type *</label>
                <select
                  style={{
                    ...inputStyle("service"),
                    appearance: "none",
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%231a1008' stroke-width='1.5'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "16px",
                    backgroundPosition: "right 14px center",
                    paddingRight: "2.5rem",
                    cursor: "pointer",
                  }}
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option value="">Select a service…</option>
                  {siteConfig.services.map((s) => (
                    <option key={s.id} value={s.slug}>
                      {s.title}
                    </option>
                  ))}
                </select>
                {errors.service && <span style={errorStyle}>{errors.service}</span>}

                {/* Message */}
                <label style={fieldLabel}>Your message *</label>
                <textarea
                  rows={5}
                  style={{
                    ...inputStyle("message"),
                    resize: "none",
                    lineHeight: 1.7,
                  }}
                  placeholder="Tell us about your project, timeline, and vision…"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                {errors.message && <span style={errorStyle}>{errors.message}</span>}

                {/* Privacy checkbox */}
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.7rem",
                    cursor: "pointer",
                    marginBottom: "1.5rem",
                    userSelect: "none",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    style={{ display: "none" }}
                  />
                  <span
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "5px",
                      border: agreed ? `2px solid ${ACCENT}` : "2px solid rgba(26,16,8,0.2)",
                      background: agreed ? ACCENT : "transparent",
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.18s",
                    }}
                  >
                    {agreed && (
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                        <polyline points="2,6 5,9 10,3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <span style={{ fontFamily: "var(--font-primary)", fontSize: "0.8rem", color: "rgba(26,16,8,0.62)" }}>
                    I agree to the{" "}
                    <a href="/privacy" style={{ color: ACCENT, textDecoration: "underline" }}>
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "submitting" || !agreed}
                  style={{
                    ...submitBtn,
                    background: agreed ? DARK : "rgba(26,16,8,0.25)",
                    cursor: agreed ? "pointer" : "not-allowed",
                    opacity: agreed ? 1 : 0.6,
                  }}
                  onMouseEnter={(e) => {
                    if (!agreed) return;
                    (e.currentTarget as HTMLButtonElement).style.background = ACCENT;
                    (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = DARK;
                    (e.currentTarget as HTMLButtonElement).style.transform = "none";
                  }}
                >
                  {status === "submitting" ? "Sending…" : "Send Message"}
                  {status !== "submitting" && <IconArrow />}
                </button>

                {/* Status messages */}
                {status === "success" && (
                  <p
                    style={{
                      fontFamily: "var(--font-primary)",
                      fontSize: "0.82rem",
                      color: "#1a6b2c",
                      marginTop: "1rem",
                      marginBottom: 0,
                      padding: "0.75rem 1rem",
                      background: "#1a6b2c12",
                      borderRadius: "0.75rem",
                      border: "1px solid #1a6b2c30",
                    }}
                  >
                    ✓ &nbsp;Message received — we&apos;ll be in touch shortly.
                  </p>
                )}
                {status === "error" && (
                  <p
                    style={{
                      fontFamily: "var(--font-primary)",
                      fontSize: "0.82rem",
                      color: ACCENT,
                      marginTop: "1rem",
                      marginBottom: 0,
                      padding: "0.75rem 1rem",
                      background: `${ACCENT}10`,
                      borderRadius: "0.75rem",
                      border: `1px solid ${ACCENT}30`,
                    }}
                  >
                    Something went wrong. Please try again or email us directly.
                  </p>
                )}
              </form>
            </div>
            {/* ── END RIGHT ── */}
          </div>
        </div>
      </section>
    </>
  );
}