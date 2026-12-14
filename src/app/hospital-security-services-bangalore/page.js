import LandingPageTemplate from "@/components/templates/LandingPageTemplate";

export const metadata = {
  title: "Hospital Security Services in Bangalore",
  description:
    "Trained healthcare and hospital security guards in Bangalore for ER crowd control, ICU/NICU access, and 24/7 patient & staff safety.",
  alternates: {
    canonical: "/hospital-security-services-bangalore",
  },
};

export default function HospitalSecurityPage() {
  return (
    <LandingPageTemplate
      eyebrow="HEALTHCARE & HOSPITAL SECURITY"
      headline="Hospital Security Services in Bangalore"
      supportCopy="Calm, vigilant 24/7 security teams trained for emergency rooms, ICU/NICU access control, ambulance bay coordination, and patient safety."
      heroImage="/authentic-photos/supervisor-field-inspection.webp"
      heroAlt="Hospital Security Services in Bangalore"
      urlPath="/hospital-security-services-bangalore"
      breadcrumbName="Hospital Security Services"
      serviceName="Hospital & Healthcare Security Services in Bangalore"
      serviceDescription="Specialized hospital security guards for emergency wards, visitor pass enforcement, ambulance bay traffic control, and healthcare staff protection in Bangalore."
      defaultSiteType="Hospital / Healthcare Facility"
      keyFeatures={[
        "Emergency Room (ER) Crowd Control & De-escalation",
        "ICU, NICU & Maternity Ward Restricted Access Control",
        "24/7 Ambulance Bay & Emergency Vehicle Clearance",
        "Pharmacy, Medical Store & Equipment Protection",
        "Visitor Timing Enforcement & Attendant Pass Checks",
        "Fire Safety & Bed-Evacuation Drill Support",
      ]}
      overviewParagraphs={[
        "Hospitals and specialty clinics operate 24/7 under high-stress conditions where anxious attendants, emergency arrivals, and restricted clinical zones require calm, empathetic, yet firm security management.",
        "Kingsmen trains hospital security personnel specifically in healthcare sensitivity, non-violent de-escalation, and strict ward access control. Our guards keep ambulance lanes clear, enforce attendant pass rules in ICU and maternity wards, and protect doctors, nurses, and hospital assets around the clock.",
        "We also support multi-specialty hospitals and diagnostic centers across Bangalore with integrated housekeeping and geriatric patient-care assistants.",
      ]}
      deploymentSteps={[
        {
          title: "Clinical Zone & Flow Mapping",
          detail: "We inspect ER entrances, ambulance bays, ICU/NICU corridors, pharmacy stores, and visitor waiting areas.",
        },
        {
          title: "Healthcare Post-Order Design",
          detail: "We define visitor-hour protocols, Code Blue/Code Red response roles, and staff safety escalation lines.",
        },
        {
          title: "Sensitivity & De-escalation Training",
          detail: "Verified guards are trained in calm communication with distressed families and hospital hygiene etiquette.",
        },
        {
          title: "Round-the-Clock Shift Supervision",
          detail: "24/7 field officers monitor night-shift ER posts and ensure zero unstaffed shifts.",
        },
      ]}
      faqs={[
        {
          q: "How are hospital guards trained differently from regular commercial guards?",
          a: "Hospital guards receive specialized instruction in empathetic communication, crowd de-escalation during medical emergencies, ICU/NICU access discipline, and ambulance-bay traffic control.",
        },
        {
          q: "Do you also provide patient-care attendants or hospital housekeeping?",
          a: "Yes. Alongside security guarding, Kingsmen offers geriatric/patient-care staff and clinical housekeeping services in Bangalore.",
        },
        {
          q: "Can you deploy both male and female security guards for hospital wards?",
          a: "Yes. We deploy both male and female uniformed security personnel for maternity wards, female patient floors, and frisking/screening duties.",
        },
        {
          q: "How quickly can you deploy security staff for a clinic or hospital?",
          a: "After completing the on-site assessment and post-order sign-off, we typically deploy verified teams within 3 to 5 business days.",
        },
      ]}
    />
  );
}
