import Image from "next/image";
import styles from "./ComprehensiveBanner.module.css";

export default function ComprehensiveBanner() {
  return (
    <section className={styles.bannerSection}>
      <div className={styles.bgWrapper}>
        <Image
          src="/authentic-photos/comprehensive-solutions-bg.webp"
          alt="Kingsmen Security and Facility Management Operations in Bangalore"
          fill
          sizes="100vw"
          className={styles.bgImage}
        />
      </div>

      <div className={styles.mobileOverlay} />

      <div className="container">
        <div className={styles.contentContainer}>
          <div className={styles.textContent}>
            <h2 className={styles.headline}>
              COMPREHENSIVE<br className={styles.desktopBr} />SECURITY SOLUTIONS.
            </h2>

            <div className={styles.goldDivider} />

            <p className={styles.bodyCopy}>
              Kingsmen is a premier security and facility management agency based in Bangalore.
              We deploy trained, police-verified personnel backed by continuous supervision
              and rigorous operational discipline.
            </p>

            <p className={styles.bodyCopy}>
              From corporate campuses to industrial warehouses, we ensure your facilities remain
              secure and operational 24/7.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
