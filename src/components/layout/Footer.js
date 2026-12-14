"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";
import { siteConfig } from "@/lib/siteConfig";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

const footerGallery = [
  { src: "/authentic-photos/comprehensive-solutions-bg.webp", alt: "Kingsmen corporate deployment" },
  { src: "/authentic-photos/guard-formation-portrait.webp", alt: "Kingsmen guard formation" },
  { src: "/authentic-photos/fire-safety-extinguisher-drill.webp", alt: "Fire safety training drill" },
  { src: "/authentic-photos/supervisor-field-inspection.webp", alt: "Field supervisor inspection" },
  { src: "/authentic-photos/classroom-security-training.webp", alt: "Classroom SOP training" },
  { src: "/group-photos-web/team-group-01.webp", alt: "Kingsmen operations team" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          {/* Brand Info */}
          <div className={styles.brandCol}>
            <div className={styles.logo}>
              KINGSMEN <span className={styles.goldLogo}>SECURITY</span>
            </div>
            <p className={styles.brandDesc}>
              {siteConfig.name.toUpperCase()}
              <br />
              {siteConfig.address.full}
            </p>
            <div className={styles.complianceBadge}>
              <span className={styles.complianceDot} />
              <span>
                {siteConfig.psaraLicence} • {siteConfig.isoCertificate}
              </span>
            </div>
          </div>

          {/* Core Navigation */}
          <div>
            <h3 className={styles.columnTitle}>Navigation</h3>
            <ul className={styles.linkList}>
              <li>
                <Link href="/services" className={styles.linkItem}>Our Services</Link>
              </li>
              <li>
                <Link href="/industries" className={styles.linkItem}>Industries Served</Link>
              </li>
              <li>
                <Link href="/about-us" className={styles.linkItem}>About Kingsmen</Link>
              </li>
              <li>
                <Link href="/team" className={styles.linkItem}>Leadership &amp; Team</Link>
              </li>
              <li>
                <Link href="/gallery" className={styles.linkItem}>Gallery</Link>
              </li>
              <li>
                <Link href="/contact" className={styles.linkItem}>Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Gallery */}
          <div>
            <h3 className={styles.columnTitle}>Gallery</h3>
            <div className={styles.galleryGrid}>
              {footerGallery.map((item, idx) => (
                <Link key={idx} href="/gallery" className={styles.galleryThumb}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="90px"
                    className={styles.galleryThumbImg}
                  />
                </Link>
              ))}
            </div>
            <Link href="/gallery" className={styles.linkItem}>
              View All Photos →
            </Link>
          </div>

          {/* Central Desk & Direct Contacts */}
          <div>
            <h3 className={styles.columnTitle}>Central Desk &amp; Contacts</h3>
            <div className={styles.contactList}>
              <div className={styles.contactItem}>
                <span className={styles.contactRole}>24/7 Operations &amp; Enquiries</span>
                <a
                  href={`tel:${siteConfig.centralPhoneTel}`}
                  className={styles.contactLink}
                  onClick={() => trackPhoneClick("footer-central")}
                >
                  {siteConfig.centralPhone}
                </a>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactRole}>Business Email</span>
                <a href={`mailto:${siteConfig.email}`} className={styles.contactLink}>
                  {siteConfig.email}
                </a>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactRole}>Suresh P • CEO (Ex-Air Force)</span>
                <a
                  href="tel:+918088264187"
                  className={styles.contactLink}
                  onClick={() => trackPhoneClick("footer-ceo")}
                >
                  +91 80882 64187
                </a>
              </div>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappBtn}
                onClick={() => trackWhatsAppClick("footer")}
              >
                <span>Chat on WhatsApp Business</span>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <div>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <Link href="/privacy-policy" style={{ color: "inherit", textDecoration: "none" }}>
              Privacy Policy
            </Link>
            <Link href="/terms" style={{ color: "inherit", textDecoration: "none" }}>
              Terms
            </Link>
            <span>Marathahalli, Bengaluru</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
