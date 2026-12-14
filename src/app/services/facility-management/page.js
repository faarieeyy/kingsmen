import LandingPageTemplate from "@/components/templates/LandingPageTemplate";

export const metadata = {
  title: "Facility Management & Housekeeping in Bangalore",
  description:
    "Integrated facility management, corporate housekeeping, deep sanitization, and technical maintenance services across Bangalore.",
  alternates: {
    canonical: "/services/facility-management",
  },
};

export default function FacilityManagementPage() {
  return (
    <LandingPageTemplate
      eyebrow="INTEGRATED FACILITY MANAGEMENT"
      headline="Facility Management Services in Bangalore"
      supportCopy="Complete corporate housekeeping, deep sanitization, pantry management, and preventive building maintenance across Bangalore."
      heroImage="/images/facility.jpg"
      heroAlt="Kingsmen Facility Management Services in Bangalore"
      urlPath="/services/facility-management"
      breadcrumbName="Facility Management"
      serviceName="Integrated Facility Management & Housekeeping in Bangalore"
      serviceDescription="Corporate housekeeping, deep cleaning, pest control, waste management, and building maintenance for offices, apartments, and hospitals in Bangalore."
      defaultSiteType="Corporate Office / Tech Park"
      keyFeatures={[
        "Daily Corporate Housekeeping & Restroom Hygiene Audits",
        "Mechanized Floor Scrubbing, Carpet & Facade Cleaning",
        "Pantry, Cafeteria & Office Support Staff",
        "Deep Sanitization & Scheduled Pest Control",
        "Preventive Electrical, Plumbing & HVAC Upkeep",
        "Eco-Friendly, Hospital-Grade Cleaning Consumables",
      ]}
      overviewParagraphs={[
        "A clean, well-maintained workplace directly impacts employee productivity, tenant satisfaction, and client impressions. Kingsmen delivers structured facility management and housekeeping services for corporate offices, tech parks, hospitals, schools, and residential communities across Bangalore.",
        "Our trained housekeeping teams work on scheduled checklists—covering morning pre-opening prep, hourly washroom hygiene checks, pantry upkeep, and end-of-day deep cleaning—supervised by dedicated site leads.",
        "By combining security guarding and facility management under one roof, Bangalore admin and RWA teams eliminate vendor coordination headaches and gain single-point SLA accountability.",
      ]}
      deploymentSteps={[
        {
          title: "Facility Walkthrough & Scope Audit",
          detail: "We measure floor area, washroom count, footfall, and specialized maintenance needs.",
        },
        {
          title: "Checklist & Consumables Plan",
          detail: "We define daily/weekly/monthly cleaning schedules and chemical/equipment requirements.",
        },
        {
          title: "Trained Staff & Supervisor Induction",
          detail: "Verified housekeeping staff are inducted on hygiene standards, safety signage, and waste segregation.",
        },
        {
          title: "Daily Audits & Quality Scoring",
          detail: "Site supervisors inspect washrooms, lobbies, and common areas daily with monthly client reviews.",
        },
      ]}
      faqs={[
        {
          q: "Do you supply cleaning machines and chemicals as part of the contract?",
          a: "Yes. We can provide a full-service package including mechanized scrubbers, vacuum equipment, and eco-friendly consumables, or deploy manpower using client-supplied stock.",
        },
        {
          q: "Can we bundle security guards and housekeeping into one contract?",
          a: "Yes. Many Bangalore offices, apartments, and hospitals choose our integrated security + facility management model for streamlined billing and supervision.",
        },
        {
          q: "Are your housekeeping staff background verified?",
          a: "Yes. All facility management personnel undergo identity, address, and police verification along with PF/ESI compliance.",
        },
        {
          q: "Which areas in Bangalore do you cover for facility management?",
          a: "We serve Marathahalli, Whitefield, Outer Ring Road, Electronic City, Koramangala, Indiranagar, HSR Layout, Hebbal, and Peenya.",
        },
      ]}
    />
  );
}
