import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import styles from "../page.module.css";

export const metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} under India's Digital Personal Data Protection (DPDP) Act.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section" style={{ paddingTop: "130px", paddingBottom: "80px" }}>
      <div className="container" style={{ maxWidth: "860px" }}>
        <span className={styles.eyebrow}>LEGAL & COMPLIANCE</span>
        <h1 className={styles.headline} style={{ marginTop: "12px", marginBottom: "24px" }}>
          Privacy Policy
        </h1>
        <p style={{ color: "rgba(255,255,255,0.75)", marginBottom: "28px", lineHeight: 1.7 }}>
          Last updated: November 2026. This Privacy Policy describes how{" "}
          <strong>{siteConfig.name}</strong> (&ldquo;Kingsmen&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;)
          collects, uses, and protects personal data submitted through our website in accordance with
          India&apos;s Digital Personal Data Protection (DPDP) Act, 2023.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px", lineHeight: 1.75, color: "rgba(255,255,255,0.88)" }}>
          <div>
            <h2 style={{ fontSize: "1.25rem", color: "var(--accent)", marginBottom: "8px" }}>
              1. Information We Collect
            </h2>
            <p>
              When you submit a contact enquiry or request a free site assessment, we collect your name,
              phone number, site type, Bangalore area/location, and any optional message you provide. We do
              not sell, rent, or trade your personal data to third parties.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: "1.25rem", color: "var(--accent)", marginBottom: "8px" }}>
              2. Purpose of Collection
            </h2>
            <p>
              We use your contact details solely to respond to your security or facility management enquiry,
              schedule an on-site assessment in Bangalore, prepare service proposals, and coordinate
              operations with you.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: "1.25rem", color: "var(--accent)", marginBottom: "8px" }}>
              3. Data Retention & Security
            </h2>
            <p>
              Enquiry records are retained only as long as necessary to fulfill your request or comply with
              applicable Indian legal and statutory obligations. Access is restricted to authorized
              operations and leadership personnel.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: "1.25rem", color: "var(--accent)", marginBottom: "8px" }}>
              4. Your Rights Under the DPDP Act
            </h2>
            <p>
              You may request access to, correction of, or deletion of your personal contact details at any
              time by emailing{" "}
              <a href={`mailto:${siteConfig.email}`} style={{ color: "var(--accent)" }}>
                {siteConfig.email}
              </a>{" "}
              or calling{" "}
              <a href={`tel:${siteConfig.centralPhoneTel}`} style={{ color: "var(--accent)" }}>
                {siteConfig.centralPhone}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: "1.25rem", color: "var(--accent)", marginBottom: "8px" }}>
              5. Grievance & Office Address
            </h2>
            <p>
              {siteConfig.name}
              <br />
              {siteConfig.address.full}
            </p>
          </div>
        </div>

        <div style={{ marginTop: "36px" }}>
          <Link href="/contact" className="primary-btn">
            CONTACT OUR TEAM
          </Link>
        </div>
      </div>
    </section>
  );
}
