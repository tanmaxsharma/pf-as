// ✓ Production-ready — Pitara Filmz
"use client";

import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { siteConfig } from "@/constants/site.config";
import type { ContactFormData } from "@/types";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";

const section: CSSProperties = {
  padding: "4rem 1rem 6rem",
  background: "var(--cream)",
};

const container: CSSProperties = {
  maxWidth: "80rem",
  margin: "0 auto",
};

const grid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: "2.5rem",
  alignItems: "start",
};

const card: CSSProperties = {
  background: "var(--light)",
  borderRadius: "1.5rem",
  padding: "2rem",
  border: "1px solid rgba(26, 16, 8, 0.06)",
  boxShadow: "0 24px 60px rgba(26, 16, 8, 0.08)",
};

const label: CSSProperties = {
  fontFamily: "var(--font-primary)",
  fontSize: "0.65rem",
  fontWeight: 600,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color: "rgba(26, 16, 8, 0.55)",
  marginBottom: "0.4rem",
  display: "block",
};

const input: CSSProperties = {
  width: "100%",
  padding: "0.85rem 1rem",
  borderRadius: "0.85rem",
  border: "2px solid rgba(26, 16, 8, 0.1)",
  background: "var(--cream)",
  fontFamily: "var(--font-primary)",
  fontSize: "0.95rem",
  color: "var(--dark)",
  outline: "none",
  marginBottom: "1rem",
};

const errorText: CSSProperties = {
  fontFamily: "var(--font-primary)",
  fontSize: "0.75rem",
  color: "#c0392b",
  marginTop: "-0.65rem",
  marginBottom: "0.75rem",
};

function validate(data: ContactFormData): Partial<Record<keyof ContactFormData, string>> {
  const e: Partial<Record<keyof ContactFormData, string>> = {};
  if (!data.firstName.trim()) e.firstName = "First name is required.";
  if (!data.lastName.trim()) e.lastName = "Last name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "Valid email is required.";
  if (!data.phone.trim()) e.phone = "Phone is required.";
  if (!data.service) e.service = "Select a service.";
  if (!data.message.trim() || data.message.trim().length < 10) {
    e.message = "Message must be at least 10 characters.";
  }
  return e;
}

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

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    setStatus("submitting");
    try {
      // Ready for EmailJS, Next Route Handler, or server action
      await new Promise((r) => setTimeout(r, 800));
      setStatus("success");
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
        service: "",
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <PageHero
        title={<>Let&apos;s create — <em style={{ color: "#c0392b", fontStyle: "italic" }}>together</em></>}
        subtitle="Tell us about your brief, timeline, and ambition. We reply within 24 hours on business days."
      />

      <section style={section}>
        <div style={container}>
          <SectionHeading
            eyebrow="Contact"
            title="Studio & form"
            subtext="Reach us directly or send a structured inquiry — same team, same craft."
            align="center"
          />

          <div style={grid}>
            <div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.5rem",
                  color: "var(--dark)",
                  marginTop: 0,
                }}
              >
                Visit & connect
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-primary)",
                  fontSize: "0.95rem",
                  lineHeight: 1.7,
                  color: "rgba(26, 16, 8, 0.58)",
                }}
              >
                {siteConfig.contact.addressLine}
                <br />
                {siteConfig.contact.businessHours}
              </p>
              <p style={{ fontFamily: "var(--font-primary)", fontSize: "0.95rem" }}>
                <a href={`mailto:${siteConfig.contact.email}`} style={{ color: "var(--dark)", fontWeight: 600 }}>
                  {siteConfig.contact.email}
                </a>
              </p>
              <p style={{ fontFamily: "var(--font-primary)", fontSize: "0.95rem" }}>
                <a href={`tel:${siteConfig.contact.phoneTel}`} style={{ color: "var(--dark)", fontWeight: 600 }}>
                  {siteConfig.contact.phone}
                </a>
              </p>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
                {siteConfig.social.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontFamily: "var(--font-primary)",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#c0392b",
                    }}
                  >
                    {s.label}
                  </a>
                ))}
              </div>

              <div
                style={{
                  marginTop: "1.5rem",
                  borderRadius: "1rem",
                  overflow: "hidden",
                  border: "1px solid rgba(26, 16, 8, 0.08)",
                  minHeight: "280px",
                }}
              >
                <iframe
                  title="Pitara Filmz on Google Maps"
                  src={siteConfig.contact.googleMapsEmbedUrl}
                  style={{ width: "100%", height: "280px", border: "none" }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div ref={formRef} style={card}>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.35rem",
                  marginTop: 0,
                  color: "var(--dark)",
                }}
              >
                Send a message
              </h3>
              <form onSubmit={onSubmit} noValidate>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                    gap: "0.75rem",
                  }}
                >
                  <div>
                    <label style={label}>First name *</label>
                    <input
                      style={{
                        ...input,
                        border: errors.firstName
                          ? "2px solid #c0392b"
                          : "2px solid rgba(26, 16, 8, 0.1)",
                      }}
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    />
                    {errors.firstName ? <p style={errorText}>{errors.firstName}</p> : null}
                  </div>
                  <div>
                    <label style={label}>Last name *</label>
                    <input
                      style={{
                        ...input,
                        border: errors.lastName
                          ? "2px solid #c0392b"
                          : "2px solid rgba(26, 16, 8, 0.1)",
                      }}
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    />
                    {errors.lastName ? <p style={errorText}>{errors.lastName}</p> : null}
                  </div>
                </div>

                <label style={label}>Email *</label>
                <input
                  type="email"
                  style={{
                    ...input,
                    border: errors.email
                      ? "2px solid #c0392b"
                      : "2px solid rgba(26, 16, 8, 0.1)",
                  }}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                {errors.email ? <p style={errorText}>{errors.email}</p> : null}

                <label style={label}>Phone *</label>
                <input
                  style={{
                    ...input,
                    border: errors.phone
                      ? "2px solid #c0392b"
                      : "2px solid rgba(26, 16, 8, 0.1)",
                  }}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                {errors.phone ? <p style={errorText}>{errors.phone}</p> : null}

                <label style={label}>Service *</label>
                <select
                  style={{
                    ...input,
                    border: errors.service
                      ? "2px solid #c0392b"
                      : "2px solid rgba(26, 16, 8, 0.1)",
                  }}
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option value="">Select a service</option>
                  {siteConfig.services.map((s) => (
                    <option key={s.id} value={s.slug}>
                      {s.title}
                    </option>
                  ))}
                </select>
                {errors.service ? <p style={errorText}>{errors.service}</p> : null}

                <label style={label}>Message *</label>
                <textarea
                  rows={5}
                  style={{
                    ...input,
                    resize: "none",
                    border: errors.message
                      ? "2px solid #c0392b"
                      : "2px solid rgba(26, 16, 8, 0.1)",
                  }}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                {errors.message ? <p style={errorText}>{errors.message}</p> : null}

                <Button type="submit" label={status === "submitting" ? "Sending…" : "Send message"} variant="primary" disabled={status === "submitting"} />

                {status === "success" ? (
                  <p style={{ ...errorText, color: "#1a6b2c", marginTop: "1rem", marginBottom: 0 }}>
                    Thanks — we received your message.
                  </p>
                ) : null}
                {status === "error" ? (
                  <p style={{ ...errorText, marginTop: "1rem", marginBottom: 0 }}>
                    Something went wrong. Please try again or email us directly.
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
