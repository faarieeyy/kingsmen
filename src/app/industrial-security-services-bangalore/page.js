import LandingPageTemplate from "@/components/templates/LandingPageTemplate";

export const metadata = {
  title: "Industrial Security Services in Bangalore",
  description:
    "Industrial and factory security guards in Bangalore for Peenya, Bommasandra, Whitefield, and Hosur Road. Material gate passes, perimeter patrols, and fire safety.",
  alternates: {
    canonical: "/industrial-security-services-bangalore",
  },
};

export default function IndustrialSecurityPage() {
  return (
    <LandingPageTemplate
      eyebrow="INDUSTRIAL & FACTORY SECURITY"
      headline="Industrial Security Services in Bangalore"
      supportCopy="Strict material gate-pass control, perimeter guarding, shift-change crowd management, and industrial fire-safety vigilance for factories across Bangalore."
      heroImage="/authentic-photos/guard-formation-portrait.webp"
      heroAlt="Industrial Security Guards in Bangalore"
      urlPath="/industrial-security-services-bangalore"
      breadcrumbName="Industrial Security Services"
      serviceName="Industrial & Factory Security Services in Bangalore"
      serviceDescription="PSARA-compliant industrial security guards for manufacturing plants, material inward/outward verification, weighbridge checks, and 24/7 perimeter patrolling in Bangalore."
      defaultSiteType="Industrial Plant / Factory"
      keyFeatures={[
        "Strict Material Inward / Outward Gate-Pass & Challan Checks",
        "Shift-Change Worker Screening & Attendance Coordination",
        "24/7 Perimeter Wall & Scrap-Yard Patrolling",
        "Weighbridge & Commercial Vehicle Movement Logging",
        "Industrial Fire-Safety & PPE Compliance Checks",
        "Ex-Servicemen Led Night Audits & Incident Reporting",
      ]}
      overviewParagraphs={[
        "Manufacturing plants and industrial units in Peenya, Bommasandra, Jigani, Whitefield, and Hosur Road face continuous risks around raw-material pilferage, unauthorized entry, shift-change congestion, and fire hazards.",
        "Kingsmen provides physically fit, PSARA-compliant industrial security guards who enforce disciplined gate-pass verification, inspect outgoing vehicles and scrap movement, and patrol large factory perimeters through the night.",
        "Our Ex-Army and Ex-Air Force leadership structure ensures strict chain-of-command discipline, daily roll-call accountability, and seamless coordination with your plant HR and EHS (Environment, Health & Safety) teams.",
      ]}
      deploymentSteps={[
        {
          title: "Plant Perimeter & Gate Audit",
          detail: "We inspect main truck gates, worker entry turnstiles, scrap yards, fuel storage, and boundary lighting.",
        },
        {
          title: "Material Control & EHS SOPs",
          detail: "We align gate registers, challan sign-offs, and PPE checks with your plant operations and audit teams.",
        },
        {
          title: "Verified Industrial Guard Induction",
          detail: "Guards trained in frisking, vehicle logs, and basic industrial firefighting are inducted on site.",
        },
        {
          title: "24/7 Patrols & Reliever Coverage",
          detail: "Field officers conduct surprise night inspections and guarantee uninterrupted shift coverage.",
        },
      ]}
      faqs={[
        {
          q: "Do your industrial guards handle material inward/outward registers?",
          a: "Yes. Our gate supervisors are trained to verify delivery challans, returnable/non-returnable gate passes, and weighbridge slips before clearing any vehicle.",
        },
        {
          q: "Which industrial estates around Bangalore do you cover?",
          a: "We deploy across Peenya Industrial Area, Bommasandra, Jigani, Electronic City, Whitefield, KIADB industrial zones, and Hosur Road.",
        },
        {
          q: "Are your guards trained in industrial fire safety?",
          a: "Yes. Guards undergo basic fire-extinguisher handling, hydrant awareness, and emergency evacuation drill training.",
        },
        {
          q: "Can Kingsmen also supply industrial manpower alongside security guards?",
          a: "Yes. We provide verified packaging, loading, helper, and housekeeping manpower for manufacturing plants.",
        },
      ]}
    />
  );
}
