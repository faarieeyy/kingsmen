import Image from "next/image";
import styles from "@/app/page.module.css";
import SiteAssessmentForm from "@/components/forms/SiteAssessmentForm";
import JsonLd, {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/siteConfig";

export default function LandingPageTemplate({
  eyebrow,
  headline,
  supportCopy,
  heroImage,
  heroAlt,
  urlPath,
  breadcrumbName,
  serviceName,
  serviceDescription,
  defaultSiteType,
  keyFeatures = [],
  overviewTitle = "Operational Overview & Bangalore Coverage",
  overviewParagraphs = [],
  deploymentSteps = [],
  areasCovered = siteConfig.serviceAreas,
  faqs = [],
}) {
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: serviceName,
          description: serviceDescription,
          urlPath,
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: breadcrumbName, path: urlPath },
        ])}
      />
      {faqs.length > 0 && <JsonLd data={buildFaqSchema(faqs)} />}

      <section className={styles.hero} style={{ minHeight: "55vh" }}>
        <div className={styles.heroBackground}>
          <Image
            src={heroImage}
            alt={heroAlt}
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        </div>
        <div className="container">
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>{eyebrow}</span>
            <h1 className={styles.headline}>{headline}</h1>
            <p className={styles.supportCopy}>{supportCopy}</p>
            <a href="#assessment-form" className="primary-btn">
              REQUEST FREE SITE ASSESSMENT ↓
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.bentoGrid} style={{ marginBottom: "48px" }}>
            <div className={styles.bentoCard}>
              <h2 style={{ fontSize: "1.45rem", marginBottom: "18px", color: "var(--accent)" }}>
                Key Capabilities
              </h2>
              <ul
                style={{
                  listStyle: "none",
                  fontSize: "1.02rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  padding: 0,
                  lineHeight: 1.6,
                }}
              >
                {keyFeatures.map((feat, idx) => (
                  <li key={idx}>• {feat}</li>
                ))}
              </ul>
            </div>

            <div className={styles.bentoCard}>
              <h2 style={{ fontSize: "1.45rem", marginBottom: "16px", color: "var(--accent)" }}>
                {overviewTitle}
              </h2>
              {overviewParagraphs.map((para, idx) => (
                <p key={idx} style={{ marginBottom: "14px", lineHeight: 1.75, color: "rgba(255,255,255,0.88)" }}>
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className={styles.bentoGrid} style={{ marginBottom: "48px" }}>
            <div className={styles.bentoCard}>
              <h2 style={{ fontSize: "1.45rem", marginBottom: "16px", color: "var(--accent)" }}>
                How Deployment Works
              </h2>
              <ol
                style={{
                  paddingLeft: "20px",
                  fontSize: "0.98rem",
                  color: "rgba(255,255,255,0.88)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  lineHeight: 1.65,
                }}
              >
                {deploymentSteps.map((step, idx) => (
                  <li key={idx}>
                    <strong style={{ color: "#ffffff" }}>{step.title}:</strong> {step.detail}
                  </li>
                ))}
              </ol>
            </div>

            <div className={styles.bentoCard}>
              <h2 style={{ fontSize: "1.45rem", marginBottom: "16px", color: "var(--accent)" }}>
                Areas Covered in Bangalore
              </h2>
              <p style={{ marginBottom: "16px", lineHeight: 1.7, color: "rgba(255,255,255,0.85)" }}>
                From our Marathahalli command center, we deploy verified teams and field patrol
                supervisors across all major commercial, residential, and industrial zones in Bengaluru:
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {areasCovered.map((area) => (
                  <span
                    key={area}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "9999px",
                      fontSize: "0.85rem",
                      background: "rgba(255, 215, 0, 0.1)",
                      border: "1px solid rgba(255, 215, 0, 0.25)",
                      color: "rgba(255, 255, 255, 0.92)",
                    }}
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {faqs.length > 0 && (
            <div className={styles.bentoCard} style={{ marginBottom: "56px" }}>
              <h2 style={{ fontSize: "1.55rem", marginBottom: "24px", color: "var(--accent)" }}>
                Frequently Asked Questions
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    style={{
                      paddingBottom: idx < faqs.length - 1 ? "18px" : 0,
                      borderBottom:
                        idx < faqs.length - 1 ? "1px solid rgba(255, 255, 255, 0.08)" : "none",
                    }}
                  >
                    <h3 style={{ fontSize: "1.08rem", color: "#ffffff", marginBottom: "8px" }}>
                      {faq.q}
                    </h3>
                    <p style={{ color: "rgba(255, 255, 255, 0.82)", lineHeight: 1.7, fontSize: "0.96rem" }}>
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <SiteAssessmentForm
            defaultSiteType={defaultSiteType}
            source={urlPath.replace(/\//g, "-").replace(/^-/, "")}
            heading={`Request a Free ${breadcrumbName} Assessment`}
            subheading="Share your site type and Bangalore area. Our operations team will schedule an on-site walkthrough and send a tailored deployment plan."
          />
        </div>
      </section>
    </>
  );
}
