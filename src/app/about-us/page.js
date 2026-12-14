import Link from "next/link";
import Image from "next/image";
import styles from "../page.module.css";
import TeamSection from "@/components/about/TeamSection";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "Security Company in Bangalore | About Kingsmen",
  description:
    "About Kingsmen (IND) Services Private Limited — Ex-Army founded security and facility management company in Bangalore.",
  alternates: {
    canonical: "/about-us",
  },
};

export default function AboutUs() {
  return (
    <>
      <section className={styles.hero} style={{ minHeight: "62vh", paddingBottom: "70px" }}>
        <div className={styles.heroBackground}>
          <Image
            src="/authentic-photos/boardroom-leadership-meeting.webp"
            alt="Kingsmen Executive Leadership and Operations Team in Bangalore"
            fill
            style={{ objectFit: "cover", objectPosition: "center 35%" }}
            priority
          />
        </div>
        <div className="container" style={{ width: "100%" }}>
          <div className={styles.heroContent} style={{ maxWidth: "780px" }}>
            <span className={styles.eyebrow}>ABOUT KINGSMEN</span>
            <h1 className={styles.headline} style={{ marginTop: "12px", marginBottom: "16px" }}>
              <span>COMMITTED TO DELIVER</span>{" "}
              <span className={styles.goldText}>QUALITY SERVICES.</span>
            </h1>
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{
          backgroundColor: "var(--navy-midnight)",
          position: "relative",
          zIndex: 2,
          paddingTop: "90px",
          paddingBottom: "90px",
        }}
      >
        <div className="container">
          <div className={styles.introGrid}>
            <div>
              <span className={styles.sectionNumber}>EX-FORCES LED</span>
              <div className="gold-line" style={{ marginBottom: "26px", width: "50px" }}></div>
              <h2 className={styles.introStatement}>
                DISCIPLINED OPERATIONS ACROSS BANGALORE.
              </h2>
            </div>

            <div className={styles.introInfo}>
              <p>
                We take pride in having been founded by Mr. Sunny P.V (Ex-Army),
                who instilled in us the values of hard work, accountability, and commitment to excellence.
              </p>
              <p>
                Our operations are led by experienced professionals who have served the nation with distinction.
                Mr. Suresh P (Ex-Air Force) brings operational discipline, field supervision, and structured
                training standards to every client site.
              </p>
              <div
                style={{
                  marginTop: "24px",
                  padding: "16px 20px",
                  borderRadius: "10px",
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 215, 0, 0.25)",
                  fontSize: "0.95rem",
                  lineHeight: 1.7,
                }}
              >
                <div>
                  <strong>PSARA Compliance:</strong> {siteConfig.psaraLicence}
                </div>
                <div>
                  <strong>Quality Standard:</strong> {siteConfig.isoCertificate}
                </div>
              </div>
              <div style={{ marginTop: "32px" }}>
                <Link href="/security-audit-bangalore" className="primary-btn">
                  REQUEST FREE SITE ASSESSMENT
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Show Founders & Leadership only on /about-us, linking to full /team page */}
      <TeamSection showHeader={true} leadershipOnly={true} />
    </>
  );
}
