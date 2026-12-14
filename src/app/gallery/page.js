import Image from "next/image";
import Link from "next/link";
import pageStyles from "../page.module.css";
import styles from "./gallery.module.css";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata = {
  title: "Gallery",
  description:
    "Explore photos of Kingsmen Security teams, field inspections, fire safety drills, classroom training, and corporate deployments across Bangalore.",
  alternates: {
    canonical: "/gallery",
  },
};

const galleryPhotos = [
  {
    src: "/authentic-photos/comprehensive-solutions-bg.webp",
    alt: "Kingsmen Security team outside corporate campus in Bangalore",
    caption: "Corporate Campus Deployment — Bangalore",
  },
  {
    src: "/authentic-photos/guard-formation-portrait.webp",
    alt: "Kingsmen uniformed security officers in formation",
    caption: "Uniformed Guarding Formation",
  },
  {
    src: "/authentic-photos/guard-uniform-cadres.webp",
    alt: "Kingsmen security officer cadres on duty",
    caption: "Manned Guarding & Supervisory Cadres",
  },
  {
    src: "/authentic-photos/guard-profile-lineup.webp",
    alt: "Kingsmen security personnel lineup",
    caption: "Residential & Commercial Gate Security Team",
  },
  {
    src: "/authentic-photos/corporate-guards-salute-crouzet.webp",
    alt: "Kingsmen security officers saluting at corporate facility",
    caption: "Corporate Facility Parade & Salute",
  },
  {
    src: "/authentic-photos/techpark-security-lineup.webp",
    alt: "Tech park security lineup in Bangalore",
    caption: "IT Tech Park Security Briefing",
  },
  {
    src: "/authentic-photos/supervisor-field-inspection.webp",
    alt: "Field supervisor inspecting deployed security team",
    caption: "24/7 Field Supervisor Inspection",
  },
  {
    src: "/authentic-photos/fire-safety-extinguisher-drill.webp",
    alt: "Kingsmen fire extinguisher safety drill",
    caption: "Hands-On Fire Extinguisher Training",
  },
  {
    src: "/authentic-photos/fire-drill-hose-training.webp",
    alt: "Industrial fire hose drill demonstration",
    caption: "Emergency Fire Hose & Evacuation Drill",
  },
  {
    src: "/authentic-photos/classroom-security-training.webp",
    alt: "Classroom training session for Kingsmen guards",
    caption: "Classroom Induction & SOP Training",
  },
  {
    src: "/authentic-photos/boardroom-leadership-meeting.webp",
    alt: "Kingsmen executive leadership meeting",
    caption: "Operations & Leadership Strategy",
  },
  {
    src: "/authentic-photos/campus-parade-drill.webp",
    alt: "Morning parade drill on campus",
    caption: "Morning Roll-Call & Parade Drill",
  },
  {
    src: "/group-photos-web/team-group-01.webp",
    alt: "Kingsmen operations and security group photo",
    caption: "Kingsmen Operations Team",
  },
  {
    src: "/group-photos-web/team-security-01.webp",
    alt: "Kingsmen security squad group photo",
    caption: "Deployed Security Squad",
  },
  {
    src: "/group-photos-web/team-group-02.webp",
    alt: "Kingsmen team members together",
    caption: "Field & Supervision Personnel",
  },
];

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />

      <section className="section" style={{ paddingTop: "130px", paddingBottom: "80px" }}>
        <div className="container">
          <div style={{ maxWidth: "760px", marginBottom: "40px" }}>
            <span className={pageStyles.eyebrow}>OUR TEAM IN ACTION</span>
            <h1 className={pageStyles.headline} style={{ marginTop: "12px", marginBottom: "14px" }}>
              KINGSMEN <span style={{ color: "#FFD700" }}>GALLERY</span>
            </h1>
            <p className={pageStyles.supportCopy} style={{ marginBottom: 0 }}>
              Real deployments, training drills, field inspections, and our uniformed personnel across Bangalore.
            </p>
          </div>

          <div className={styles.grid}>
            {galleryPhotos.map((photo, idx) => (
              <div key={idx} className={styles.card}>
                <div className={styles.imageWrap}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"
                    className={styles.image}
                  />
                </div>
                <div className={styles.caption}>{photo.caption}</div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <Link href="/security-audit-bangalore" className="primary-btn">
              REQUEST FREE SITE ASSESSMENT
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
