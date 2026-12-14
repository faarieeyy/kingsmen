import LandingPageTemplate from "@/components/templates/LandingPageTemplate";

export const metadata = {
  title: "Professional Security Guard Services in Bangalore",
  description:
    "PSARA-compliant, police-verified security guard services in Bangalore for corporate offices, apartments, factories, warehouses, and commercial buildings.",
  alternates: {
    canonical: "/services/security-service",
  },
};

export default function SecurityServicePage() {
  return (
    <LandingPageTemplate
      eyebrow="MANNED GUARDING"
      headline="Professional Security Services in Bangalore"
      supportCopy="PSARA-compliant, police-verified security guards deployed across Bangalore with 24/7 field supervision and armed-forces-inspired discipline."
      heroImage="/authentic-photos/guard-uniform-cadres.webp"
      heroAlt="Professional Manned Security Guard Services in Bangalore"
      urlPath="/services/security-service"
      breadcrumbName="Security Services"
      serviceName="Manned Security Guard Services in Bangalore"
      serviceDescription="Licensed, police-verified manned guarding for corporate tech parks, residential communities, industrial plants, warehouses, and retail spaces in Bangalore."
      defaultSiteType="Corporate Office / Tech Park"
      keyFeatures={[
        "Ex-Army Founded & Ex-Air Force Led Field Supervision",
        "100% Police & Background Verified Guarding Personnel",
        "24/7 Mobile Patrols & Unannounced Night Inspections",
        "Emergency First Aid, Fire Safety & Evacuation Readiness",
        "Full Statutory Compliance (PSARA, PF, ESI, Minimum Wages)",
        "Standby Reliever Pool for Zero Unstaffed Shifts",
      ]}
      overviewParagraphs={[
        "Kingsmen delivers dependable, uniformed manned guarding across Bengaluru for corporate offices, gated residential societies, industrial plants, warehouses, hospitals, and educational campuses.",
        "Every guard completes structured induction covering gate access control, visitor management, material register auditing, and emergency response before stepping onto a client post. Our field officers conduct regular day and unannounced night checks from our Marathahalli command center.",
        "Whether you need a single gate team in Whitefield or multi-shift plant protection in Peenya or Electronic City, we tailor post orders and shift schedules to your site's exact risk profile.",
      ]}
      deploymentSteps={[
        {
          title: "Free On-Site Risk Assessment",
          detail: "Our operations lead inspects your perimeter, entry gates, blind spots, and shift requirements.",
        },
        {
          title: "Custom Post Orders & Headcount",
          detail: "We finalize post-by-post SOPs, 8-hour or 12-hour shifts, and escalation protocols.",
        },
        {
          title: "Verified Guard Induction",
          detail: "Police-verified, uniformed personnel are briefed on your site's access rules and safety equipment.",
        },
        {
          title: "24/7 Supervision & Reporting",
          detail: "Continuous patrol audits, attendance tracking, and monthly SLA reviews keep standards high.",
        },
      ]}
      faqs={[
        {
          q: "Are Kingsmen security guards PSARA and police verified?",
          a: "Yes. Every guard undergoes background and police verification along with full statutory compliance (PF, ESI, and Karnataka Minimum Wages).",
        },
        {
          q: "Do you provide both 8-hour and 12-hour shift models?",
          a: "Yes. We structure 8-hour or 12-hour rotational shifts depending on your site's operational hours and compliance preferences.",
        },
        {
          q: "How quickly can you deploy guards in Bangalore?",
          a: "Standard deployments begin within 3 to 7 business days after completing the site assessment and post-order sign-off.",
        },
        {
          q: "Which areas of Bangalore do you serve?",
          a: "We deploy across Whitefield, Marathahalli, Outer Ring Road, Electronic City, Koramangala, Indiranagar, Hebbal, Peenya, Bommasandra, and Bellandur.",
        },
      ]}
    />
  );
}
