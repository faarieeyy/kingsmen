import Image from "next/image";
import styles from "../page.module.css";
import SiteAssessmentForm from "@/components/forms/SiteAssessmentForm";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata = {
  title: "Free Security Assessment in Bangalore",
  description:
    "Request a free, on-site security and facility assessment for your corporate office, apartment, warehouse, or industrial plant in Bangalore.",
  alternates: {
    canonical: "/security-audit-bangalore",
  },
};

export default function SecurityAuditPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Free Security Assessment", path: "/security-audit-bangalore" },
        ])}
      />

      <section className={styles.hero} style={{ minHeight: "55vh" }}>
        <div className={styles.heroBackground}>
          <Image
            src="/authentic-photos/supervisor-field-inspection.webp"
            alt="Free Security and Facility Assessment in Bangalore"
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        </div>
        <div className="container">
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>FREE ON-SITE ASSESSMENT</span>
            <h1 className={styles.headline}>
              <span>Free Security &amp; Facility</span>{" "}
              <span>Assessment in Bangalore</span>
            </h1>
            <p className={styles.supportCopy}>
              Request a no-obligation on-site security and facility walkthrough for your premises in Bangalore.
            </p>
            <a href="#assessment-form" className="primary-btn">
              BOOK YOUR FREE ASSESSMENT ↓
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SiteAssessmentForm
            source="security-audit-bangalore"
            heading="Book Your Free Site Assessment"
            subheading="Fill in your site type and Bangalore area. Our senior operations officer will schedule an on-site walkthrough."
          />

          <div className={styles.bentoGrid} style={{ marginTop: "56px" }}>
            <div className={styles.bentoCard}>
              <h2 style={{ fontSize: "1.5rem", marginBottom: "20px", color: "var(--accent)" }}>
                What Our Site Audit Covers
              </h2>
              <ul
                style={{
                  listStyle: "none",
                  fontSize: "1.05rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: 0,
                }}
              >
                <li>• Perimeter Vulnerability &amp; Gate Control Analysis</li>
                <li>• Access Control &amp; CCTV Blind-Spot Evaluation</li>
                <li>• Manpower Shift Optimization &amp; Post Mapping</li>
                <li>• Fire Safety &amp; Emergency Evacuation Route Checks</li>
                <li>• Actionable Post-Assessment Deployment Blueprint</li>
              </ul>
            </div>

            <div className={styles.bentoCard}>
              <h2 style={{ fontSize: "1.5rem", marginBottom: "16px", color: "var(--accent)" }}>
                How Deployment Works
              </h2>
              <p style={{ marginBottom: "15px", lineHeight: 1.7 }}>
                Every facility in Bangalore has distinct entry points, shift schedules, and visitor flows.
                Our field commanders inspect your site in person before recommending headcount or SOPs.
              </p>
              <ol style={{ paddingLeft: "20px", fontSize: "1rem", color: "rgba(255,255,255,0.85)", lineHeight: 1.8 }}>
                <li>On-Site Security &amp; Risk Walkthrough</li>
                <li>Customized Post &amp; Shift Deployment Plan</li>
                <li>PSARA &amp; Police Verification &amp; Site Induction</li>
                <li>24/7 Field Supervision &amp; Reliever Coverage</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
