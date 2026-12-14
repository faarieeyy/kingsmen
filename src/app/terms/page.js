import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import styles from "../page.module.css";

export const metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.name} website and enquiry services.`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <section className="section" style={{ paddingTop: "130px", paddingBottom: "80px" }}>
      <div className="container" style={{ maxWidth: "860px" }}>
        <span className={styles.eyebrow}>LEGAL & COMPLIANCE</span>
        <h1 className={styles.headline} style={{ marginTop: "12px", marginBottom: "24px" }}>
          Terms of Service
        </h1>
        <p style={{ color: "rgba(255,255,255,0.75)", marginBottom: "28px", lineHeight: 1.7 }}>
          Last updated: November 2026. By accessing this website operated by{" "}
          <strong>{siteConfig.name}</strong>, you agree to the following terms.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px", lineHeight: 1.75, color: "rgba(255,255,255,0.88)" }}>
          <div>
            <h2 style={{ fontSize: "1.25rem", color: "var(--accent)", marginBottom: "8px" }}>
              1. Informational Purpose & Proposals
            </h2>
            <p>
              Content on this website describes our security guarding, facility management, CCTV, and
              manpower services in Bangalore. All commercial engagements, deployment headcounts, SLAs,
              and pricing are governed exclusively by a signed service agreement following a site
              assessment.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: "1.25rem", color: "var(--accent)", marginBottom: "8px" }}>
              2. Statutory Compliance
            </h2>
            <p>
              Security deployments in Karnataka are conducted in accordance with applicable Private
              Security Agencies (Regulation) Act (PSARA) requirements and labour regulations.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: "1.25rem", color: "var(--accent)", marginBottom: "8px" }}>
              3. Acceptable Use
            </h2>
            <p>
              You agree not to submit false or misleading enquiries, attempt unauthorized access to
              website systems, or misuse contact channels.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: "1.25rem", color: "var(--accent)", marginBottom: "8px" }}>
              4. Contact & Governing Law
            </h2>
            <p>
              These terms are governed by the laws of India with jurisdiction in Bengaluru, Karnataka.
              Questions may be directed to{" "}
              <a href={`mailto:${siteConfig.email}`} style={{ color: "var(--accent)" }}>
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>

        <div style={{ marginTop: "36px" }}>
          <Link href="/security-audit-bangalore" className="primary-btn">
            REQUEST SITE ASSESSMENT
          </Link>
        </div>
      </div>
    </section>
  );
}
