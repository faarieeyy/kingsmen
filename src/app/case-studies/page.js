import Link from "next/link";
import Image from "next/image";
import styles from "../page.module.css";
import SiteAssessmentForm from "@/components/forms/SiteAssessmentForm";

export const metadata = {
  title: "Client Sectors & Track Record",
  description:
    "Explore the sectors Kingsmen serves across Bangalore — corporate offices, industrial plants, apartments, hospitals, schools, and warehouses.",
  alternates: {
    canonical: "/case-studies",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className={styles.hero} style={{ minHeight: "55vh" }}>
        <div className={styles.heroBackground}>
          <Image
            src="/authentic-photos/boardroom-leadership-meeting.webp"
            alt="Kingsmen Security Operations & Client Sectors in Bangalore"
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        </div>
        <div className="container">
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>OUR TRACK RECORD</span>
            <h1 className={styles.headline}>
              <span>Client Sectors &amp;</span>{" "}
              <span>Operational Standards</span>
            </h1>
            <p className={styles.supportCopy}>
              Structured security and facility management deployments across Bangalore&apos;s key commercial, residential, and industrial corridors.
            </p>
            <Link href="/security-audit-bangalore" className="primary-btn">
              REQUEST FREE SITE ASSESSMENT
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.bentoGrid} style={{ marginBottom: "56px" }}>
            <div className={styles.bentoCard}>
              <h2 style={{ fontSize: "1.5rem", marginBottom: "20px", color: "var(--accent)" }}>
                Sectors We Serve in Bangalore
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
                <li>• Corporate Offices &amp; IT Tech Parks (ORR, Whitefield, Electronic City)</li>
                <li>• Industrial Manufacturing Plants (Peenya, Bommasandra, Hosur Road)</li>
                <li>• Gated Residential Communities &amp; Apartments</li>
                <li>• Warehouses, Cold Storage &amp; Logistics Hubs</li>
                <li>• Hospitals, Clinics &amp; Educational Campuses</li>
              </ul>
            </div>

            <div className={styles.bentoCard}>
              <h2 style={{ fontSize: "1.5rem", marginBottom: "16px", color: "var(--accent)" }}>
                Client References Available on Request
              </h2>
              <p style={{ marginBottom: "15px", lineHeight: 1.7 }}>
                For confidentiality and site security, we share verified client references and deployment
                case details directly during our site assessment and procurement discussions.
              </p>
              <p style={{ lineHeight: 1.7 }}>
                Contact our operations desk or submit the assessment form below to receive sector-relevant
                references for your facility type in Bangalore.
              </p>
            </div>
          </div>

          <SiteAssessmentForm
            source="case-studies-page"
            heading="Request Client References & Site Assessment"
            subheading="Share your facility type and area in Bangalore to receive relevant deployment references and a site walkthrough."
          />
        </div>
      </section>
    </>
  );
}
