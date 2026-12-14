"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import pageStyles from "@/app/page.module.css";
import contactStyles from "@/app/contact/contact.module.css";
import { siteConfig } from "@/lib/siteConfig";
import {
  trackFormSubmit,
  trackPhoneClick,
  trackWhatsAppClick,
} from "@/lib/analytics";

const leadership = [
  {
    name: "Suresh P",
    role: "CEO (Ex-Air Force)",
    phone: "+91 80882 64187",
    tel: "+918088264187",
    img: "/images/suresh-p.webp",
  },
  {
    name: "Tushar Sunny",
    role: "Managing Director",
    phone: "+91 99161 07029",
    tel: "+919916107029",
    img: "/images/tushar-sunny.webp",
  },
  {
    name: "Cleny Shynu",
    role: "Admin & HR",
    phone: "+91 97312 64348",
    tel: "+919731264348",
    img: "/images/cleny-shynu.webp",
  },
];

export default function ContactClient() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [query, setQuery] = useState({
    name: "",
    phone: "",
    service: "Security Guard Services",
    area: "",
    message: "",
  });

  const handleChange = (e) => {
    setQuery({ ...query, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...query,
          source: "contact-page",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to send your query right now. Please call or WhatsApp us.");
      } else {
        trackFormSubmit("contact-page", { service: query.service });
        setResult(data);
      }
    } catch {
      setError("Network error. Please try again or reach us by phone/WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const mapQuery = encodeURIComponent(siteConfig.address.full);

  return (
    <>
      <section className="section" style={{ paddingTop: "120px", paddingBottom: "70px" }}>
        <div className="container">
          <div style={{ maxWidth: "780px", marginBottom: "36px" }}>
            <span className={pageStyles.eyebrow}>GET IN TOUCH • MARATHAHALLI, BANGALORE</span>
            <h1 className={pageStyles.headline} style={{ marginBottom: "12px", marginTop: "12px" }}>
              <span>CONTACT</span>{" "}
              <span style={{ color: "#FFD700" }}>OUR TEAM</span>
            </h1>
            <p className={pageStyles.supportCopy} style={{ marginBottom: 0 }}>
              Submit your requirement below for a fast callback, or reach our central operations desk directly.
            </p>
          </div>

          <div className={pageStyles.introGrid}>
            {/* Left: Query Form right at the top */}
            <div className={contactStyles.queryPanel}>
              <h2 className={contactStyles.queryPanelTitle}>SUBMIT A QUERY</h2>
              <p className={contactStyles.queryPanelSub}>
                Enter your details and an operations officer will contact you.
              </p>

              {error && (
                <div
                  style={{
                    background: "rgba(220, 38, 38, 0.18)",
                    border: "1px solid rgba(248, 113, 113, 0.45)",
                    color: "#fecaca",
                    padding: "12px",
                    borderRadius: "8px",
                    marginBottom: "14px",
                    fontSize: "0.9rem",
                  }}
                >
                  {error}
                </div>
              )}

              {result ? (
                <div className={contactStyles.querySuccess}>
                  <strong>Thank you, {query.name || "Sir/Madam"}.</strong>
                  <p style={{ marginTop: "6px" }}>
                    Your query has been received. We will contact you at{" "}
                    <strong>{query.phone}</strong> shortly.
                  </p>
                  {result.whatsappUrl && (
                    <a
                      href={result.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="primary-btn"
                      style={{ marginTop: "14px", display: "inline-block", fontSize: "0.82rem" }}
                      onClick={() => trackWhatsAppClick("contact-confirmation")}
                    >
                      SEND INSTANT WHATSAPP ALERT →
                    </a>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className={contactStyles.formGrid}>
                    <div className={contactStyles.formField}>
                      <label htmlFor="name">Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        placeholder="Your Name"
                        className={contactStyles.formInput}
                        value={query.name}
                        onChange={handleChange}
                      />
                    </div>
                    <div className={contactStyles.formField}>
                      <label htmlFor="phone">Phone *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        placeholder="+91 Phone Number"
                        className={contactStyles.formInput}
                        value={query.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className={contactStyles.formGrid} style={{ marginTop: "12px" }}>
                    <div className={contactStyles.formField}>
                      <label htmlFor="service">Service</label>
                      <select
                        id="service"
                        name="service"
                        className={contactStyles.formSelect}
                        value={query.service}
                        onChange={handleChange}
                      >
                        <option value="Security Guard Services">Security Guard Services</option>
                        <option value="Facility Management & Housekeeping">Facility Management & Housekeeping</option>
                        <option value="Investigation Services">Investigation Services</option>
                        <option value="CCTV Installation & Surveillance">CCTV Installation & Surveillance</option>
                        <option value="Manpower Deployment">Manpower Deployment</option>
                        <option value="Geriatric Patient Care">Geriatric Patient Care</option>
                      </select>
                    </div>

                    <div className={contactStyles.formField}>
                      <label htmlFor="area">Area in Bangalore</label>
                      <input
                        type="text"
                        id="area"
                        name="area"
                        placeholder="e.g. Marathahalli, Whitefield"
                        className={contactStyles.formInput}
                        value={query.area}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className={contactStyles.formField} style={{ marginTop: "12px", marginBottom: "18px" }}>
                    <label htmlFor="message">Message (Optional)</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      placeholder="Shift count, site type, or requirements..."
                      className={contactStyles.formTextarea}
                      value={query.message}
                      onChange={handleChange}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className={contactStyles.querySubmitBtn}
                  >
                    {submitting ? "SENDING..." : "SUBMIT QUERY"}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Central Desk, Direct Contacts & Head Office */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div
                style={{
                  backgroundColor: "rgba(8, 20, 44, 0.65)",
                  padding: "22px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255, 215, 0, 0.22)",
                }}
              >
                <h2 style={{ fontSize: "1.1rem", fontWeight: "800", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "10px", color: "var(--accent)" }}>
                  CENTRAL OPERATIONS DESK (24/7)
                </h2>
                <p style={{ marginBottom: "8px", fontSize: "0.95rem", color: "rgba(255,255,255,0.9)" }}>
                  <strong>Phone:</strong>{" "}
                  <a
                    href={`tel:${siteConfig.centralPhoneTel}`}
                    style={{ color: "#FFD700" }}
                    onClick={() => trackPhoneClick("contact-central")}
                  >
                    {siteConfig.centralPhone}
                  </a>
                </p>
                <p style={{ marginBottom: "14px", fontSize: "0.95rem", color: "rgba(255,255,255,0.9)" }}>
                  <strong>Business Email:</strong>{" "}
                  <a href={`mailto:${siteConfig.email}`} style={{ color: "#FFD700" }}>
                    {siteConfig.email}
                  </a>
                </p>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primary-btn"
                    style={{ padding: "9px 18px", fontSize: "0.8rem" }}
                    onClick={() => trackWhatsAppClick("contact-central-desk")}
                  >
                    WHATSAPP BUSINESS
                  </a>
                  <Link
                    href="/security-audit-bangalore"
                    className={pageStyles.secondaryBtn}
                    style={{ padding: "9px 18px", fontSize: "0.8rem" }}
                  >
                    FREE SITE ASSESSMENT
                  </Link>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: "800", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "12px", color: "var(--white)" }}>
                  DIRECT LEADERSHIP CONTACTS
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {leadership.map((person, idx) => (
                    <div key={idx} className={contactStyles.contactCardItem}>
                      <div className={contactStyles.contactAvatar}>
                        <Image
                          src={person.img}
                          alt={person.name}
                          fill
                          style={{ objectFit: "cover" }}
                          sizes="48px"
                        />
                      </div>
                      <div className={contactStyles.contactInfo}>
                        <div className={contactStyles.contactName}>{person.name}</div>
                        <div className={contactStyles.contactRole}>{person.role}</div>
                        <a
                          href={`tel:${person.tel}`}
                          className={contactStyles.contactTel}
                          onClick={() => trackPhoneClick(person.name)}
                        >
                          {person.phone}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "rgba(8, 20, 44, 0.55)",
                  padding: "22px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <h3 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "8px", color: "var(--white)", textTransform: "uppercase" }}>
                  Head Office — Marathahalli
                </h3>
                <p style={{ marginBottom: "16px", lineHeight: "1.6", color: "rgba(255, 255, 255, 0.85)", fontSize: "0.92rem" }}>
                  {siteConfig.address.full}
                </p>
                <div style={{ borderRadius: "10px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.12)" }}>
                  <iframe
                    title="Kingsmen Security Head Office Map — Marathahalli, Bengaluru"
                    src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    width="100%"
                    height="220"
                    style={{ border: 0, display: "block" }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
