import Image from "next/image";
import styles from "../../app/page.module.css";

const stages = [
  {
    id: "01",
    title: "SELECTION",
    subtitle: "Meticulous Vetting & Merit-Based Recruitment",
    desc: "We recruit our personnel in accordance with rigorous parameters laid down in our recruitment policy. This includes education, age, physical endurance, and integrity testing. All candidates undergo extensive 5-tier verification, criminal record vetting, and police clearances before induction.",
    img: "/authentic-photos/guard-formation-lineup.webp",
  },
  {
    id: "02",
    title: "TRAINING",
    subtitle: "Ex-Servicemen Led Tactical & Emergency Drills",
    desc: "Before deployment, every Kingsmen officer undertakes comprehensive training designed by Ex-Army and Ex-Air Force commanders. Beyond core guarding discipline, personnel are trained in emergency first aid, industrial firefighting, self-defence, and access control technologies.",
    img: "/authentic-photos/fire-safety-extinguisher-drill.webp",
  },
  {
    id: "03",
    title: "SUPERVISION",
    subtitle: "24/7 Field Inspections & Command Center Audits",
    desc: "Supervision ensures uncompromised standards. Dedicated field officers and mobile patrolling squads conduct unannounced day and night surprise inspections. Our central command center operates 24/7 in English and Hindi to guarantee immediate support for any incident.",
    img: "/authentic-photos/supervisor-field-inspection.webp",
  },
];

export default function TrainingScroll() {
  return (
    <section className={`section ${styles.scrollSection}`}>
      <div className="container">
        <div style={{ marginBottom: "48px", textAlign: "center" }}>
          <h2 className={styles.introStatement} style={{ marginBottom: "12px" }}>
            <span>OPERATIONAL</span>{" "}
            <span style={{ color: "#FFD700" }}>EXCELLENCE</span>
          </h2>
          <div className="gold-line" style={{ width: "80px", margin: "0 auto 16px auto" }}></div>
          <p
            style={{
              maxWidth: "680px",
              margin: "0 auto",
              color: "rgba(255, 255, 255, 0.78)",
              fontSize: "0.95rem",
              lineHeight: 1.6,
            }}
          >
            The three foundational pillars behind our disciplined security and facility operations in Bangalore.
          </p>
        </div>

        <div className={styles.trainingList}>
          {stages.map((stage, index) => (
            <div
              key={stage.id}
              className={`${styles.trainingItem} ${
                index % 2 === 1 ? styles.trainingItemReverse : ""
              }`}
            >
              <div className={styles.trainingText}>
                <span className={styles.trainingEyebrow}>PILLAR {stage.id}</span>
                <h3 className={styles.trainingTitle}>{stage.title}</h3>
                <div className={styles.trainingSubtitle}>{stage.subtitle}</div>
                <p className={styles.trainingDesc}>{stage.desc}</p>
              </div>

              <div className={styles.trainingMedia}>
                <Image
                  src={stage.img}
                  alt={stage.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
