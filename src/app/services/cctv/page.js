import LandingPageTemplate from "@/components/templates/LandingPageTemplate";

export const metadata = {
  title: "CCTV Installation & Surveillance Services in Bangalore",
  description:
    "Commercial CCTV camera installation, NVR/cloud backup, perimeter intrusion sensors, and 24/7 control room monitoring in Bangalore.",
  alternates: {
    canonical: "/services/cctv",
  },
};

export default function CctvServicePage() {
  return (
    <LandingPageTemplate
      eyebrow="ELECTRONIC SURVEILLANCE"
      headline="CCTV & Surveillance Services in Bangalore"
      supportCopy="End-to-end CCTV design, HD/IP camera installation, NVR/cloud backup, and 24/7 command center monitoring for Bangalore facilities."
      heroImage="/services-images/cctv.webp"
      heroAlt="CCTV Installation and Surveillance Services in Bangalore"
      urlPath="/services/cctv"
      breadcrumbName="CCTV Services"
      serviceName="CCTV Installation & Surveillance Services in Bangalore"
      serviceDescription="Commercial and residential CCTV camera installation, perimeter analytics, NVR storage, and remote monitoring across Bangalore."
      defaultSiteType="Corporate Office / Tech Park"
      keyFeatures={[
        "Site Blind-Spot Mapping & Camera Placement Design",
        "HD IP, Night-Vision & ANPR Gate Camera Installation",
        "Redundant NVR & Encrypted Cloud Storage Backups",
        "AI Motion Alerts & Perimeter Intrusion Detection",
        "24/7 Control Room & Remote Mobile Viewing Setup",
        "Annual Maintenance Contracts (AMC) & Rapid Repair",
      ]}
      overviewParagraphs={[
        "Physical guarding is most effective when paired with well-positioned electronic surveillance. Kingsmen designs, installs, and maintains commercial-grade CCTV systems for offices, apartments, warehouses, factories, and schools across Bangalore.",
        "Before recommending hardware, our technical team walks your site to eliminate blind spots at entry gates, loading docks, basement ramps, and perimeter walls. We configure reliable NVR retention, night-vision clarity, and secure mobile/control-room viewing.",
        "We also offer ongoing Annual Maintenance Contracts (AMC) and integrated guard + CCTV monitoring packages so your cameras stay operational 24/7.",
      ]}
      deploymentSteps={[
        {
          title: "Blind-Spot & Lighting Survey",
          detail: "We inspect gates, corridors, parking, and perimeter walls to map optimal camera angles and cabling.",
        },
        {
          title: "System Architecture & Quote",
          detail: "We recommend camera counts, resolution, NVR storage days, and backup power requirements.",
        },
        {
          title: "Clean Installation & Configuration",
          detail: "Our technicians complete structured cabling, weatherproof mounting, and remote viewing setup.",
        },
        {
          title: "AMC & Guard Integration",
          detail: "We train your on-site security team on playback/alerts and provide preventive maintenance.",
        },
      ]}
      faqs={[
        {
          q: "Do you handle both new CCTV installations and upgrading old systems?",
          a: "Yes. We install complete IP/HD camera networks for new sites and upgrade legacy analog setups with minimal downtime.",
        },
        {
          q: "How many days of video footage retention do you configure?",
          a: "Typically 30 to 90 days depending on your compliance requirements, with optional cloud backup for critical gates.",
        },
        {
          q: "Do you provide Annual Maintenance Contracts (AMC) in Bangalore?",
          a: "Yes. Our AMC covers periodic lens cleaning, NVR health checks, hard-drive diagnostics, and rapid replacement.",
        },
        {
          q: "Can Kingsmen combine CCTV monitoring with on-site security guards?",
          a: "Yes. Our guards are trained to monitor control-room feeds and respond immediately to perimeter alerts.",
        },
      ]}
    />
  );
}
