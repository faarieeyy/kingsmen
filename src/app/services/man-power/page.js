import LandingPageTemplate from "@/components/templates/LandingPageTemplate";

export const metadata = {
  title: "Manpower Supply Services in Bangalore",
  description:
    "Verified industrial, warehouse, dark-store, and office support manpower supply in Bangalore with full PF/ESI compliance.",
  alternates: {
    canonical: "/services/man-power",
  },
};

export default function ManpowerServicePage() {
  return (
    <LandingPageTemplate
      eyebrow="INDUSTRIAL & LOGISTICS MANPOWER"
      headline="Manpower Services in Bangalore"
      supportCopy="Background-verified, reliable workforce for warehouses, e-commerce dark stores, manufacturing plants, and corporate support across Bangalore."
      heroImage="/services-images/manpower.webp"
      heroAlt="Kingsmen Manpower Supply Services in Bangalore"
      urlPath="/services/man-power"
      breadcrumbName="Manpower Service"
      serviceName="Industrial & Warehouse Manpower Services in Bangalore"
      serviceDescription="Verified manpower deployment for warehouses, dark stores, factories, packaging, loading, and office support across Bangalore."
      defaultSiteType="Warehouse / Logistics Hub"
      keyFeatures={[
        "Warehouse Pickers, Packers, Loaders & Dispatch Crews",
        "E-Commerce Dark Store & Quick-Fulfillment Staff",
        "Manufacturing Floor Helpers & Machine Support",
        "Office Boys, Reception & Admin Support Personnel",
        "Daily Roll-Calls & Standby Relievers by Field Supervisors",
        "100% Statutory Compliance (PF, ESI, Minimum Wages)",
      ]}
      overviewParagraphs={[
        "High absenteeism and unverified casual labor can halt warehouse dispatches and factory production lines. Kingsmen solves this by supplying background-verified, disciplined manpower managed by dedicated field supervisors.",
        "We deploy teams across Peenya, Bommasandra, Whitefield, Hoskote, Electronic City, and Outer Ring Road for logistics hubs, e-commerce dark stores, manufacturing units, and corporate offices.",
        "Our operations team handles recruitment, police verification, onboarding, daily attendance roll-calls, payroll, and statutory PF/ESI compliance—letting your floor managers focus on output.",
      ]}
      deploymentSteps={[
        {
          title: "Headcount & Skill Requirement Review",
          detail: "We align on shift timings, physical/technical skill needs, and seasonal volume spikes.",
        },
        {
          title: "Screening & Statutory Onboarding",
          detail: "Candidates undergo ID, address, and background checks with full PF/ESI registration.",
        },
        {
          title: "Site Induction & Safety Briefing",
          detail: "Workers are briefed on warehouse safety, PPE, and floor discipline before shift one.",
        },
        {
          title: "Daily Roll-Calls & Reliever Support",
          detail: "Field supervisors verify shift attendance and deploy relievers to prevent line halts.",
        },
      ]}
      faqs={[
        {
          q: "What types of manpower does Kingsmen supply in Bangalore?",
          a: "We supply warehouse pickers, packers, loaders, factory helpers, dark-store fulfillment staff, housekeeping teams, and office support staff.",
        },
        {
          q: "Do you handle PF, ESI, and payroll compliance?",
          a: "Yes. Kingsmen manages complete statutory compliance including PF, ESI, and Karnataka Minimum Wages documentation.",
        },
        {
          q: "How do you prevent shift absenteeism?",
          a: "Our field supervisors conduct daily roll-calls and maintain a standby reliever pool to cover sudden leaves.",
        },
        {
          q: "Can we scale headcount up during festive or peak seasons?",
          a: "Yes. We support flexible scaling for e-commerce, logistics, and manufacturing peak periods across Bangalore.",
        },
      ]}
    />
  );
}
