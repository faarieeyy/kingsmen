"use client";

import { useState } from "react";
import styles from "./SiteAssessmentForm.module.css";
import { trackFormSubmit, trackWhatsAppClick } from "@/lib/analytics";

const SITE_TYPES = [
  "Corporate Office / Tech Park",
  "Residential Apartment / Gated Community",
  "Industrial Plant / Factory",
  "Warehouse / Logistics Hub",
  "Hospital / Healthcare Facility",
  "School / Educational Campus",
  "Commercial / Retail Space",
  "Other Facility",
];

export default function SiteAssessmentForm({
  defaultSiteType = "Corporate Office / Tech Park",
  source = "site-assessment",
  heading = "Request a Free Site Assessment",
  subheading = "Share your site details and our Bangalore operations team will schedule an on-site security & facility walkthrough.",
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    siteType: defaultSiteType,
    area: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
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
          name: form.name,
          phone: form.phone,
          siteType: form.siteType,
          area: form.area,
          source,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit your request. Please try again.");
      } else {
        trackFormSubmit(source, { site_type: form.siteType, area: form.area });
        setResult(data);
      }
    } catch {
      setError("Network error. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="assessment-form" className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.eyebrow}>FREE ON-SITE ASSESSMENT • BANGALORE</span>
        <h2 className={styles.title}>{heading}</h2>
        <p className={styles.subtitle}>{subheading}</p>
      </div>

      {result ? (
        <div className={styles.successBox}>
          <strong>Thank you, {form.name}.</strong>
          <p style={{ marginTop: "6px" }}>
            Your site assessment request for <strong>{form.siteType}</strong>
            {form.area ? ` in ${form.area}` : ""} has been received. An operations officer will call{" "}
            <strong>{form.phone}</strong> shortly.
          </p>
          {result.whatsappUrl && (
            <a
              href={result.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappLink}
              onClick={() => trackWhatsAppClick(`${source}-confirmation`)}
            >
              Send Instant WhatsApp Alert →
            </a>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          {error && <div className={styles.errorBox}>{error}</div>}
          <div className={styles.grid}>
            <div className={styles.field}>
              <label htmlFor={`name-${source}`} className={styles.label}>
                Name *
              </label>
              <input
                id={`name-${source}`}
                name="name"
                type="text"
                required
                placeholder="Your Full Name"
                className={styles.input}
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor={`phone-${source}`} className={styles.label}>
                Phone *
              </label>
              <input
                id={`phone-${source}`}
                name="phone"
                type="tel"
                required
                placeholder="+91 Phone Number"
                className={styles.input}
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor={`siteType-${source}`} className={styles.label}>
                Site Type *
              </label>
              <select
                id={`siteType-${source}`}
                name="siteType"
                className={styles.select}
                value={form.siteType}
                onChange={handleChange}
              >
                {SITE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor={`area-${source}`} className={styles.label}>
                Area in Bangalore *
              </label>
              <input
                id={`area-${source}`}
                name="area"
                type="text"
                required
                placeholder="e.g. Whitefield, Marathahalli, Electronic City"
                className={styles.input}
                value={form.area}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className={styles.actions}>
            <button type="submit" disabled={submitting} className={styles.submitBtn}>
              {submitting ? "Submitting..." : "Request Free Site Assessment"}
            </button>
            <span className={styles.note}>
              Zero obligation • Response within 2 business hours
            </span>
          </div>
        </form>
      )}
    </div>
  );
}
