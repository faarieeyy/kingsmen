import LandingPageTemplate from "@/components/templates/LandingPageTemplate";

export const metadata = {
  title: "Corporate Security Services in Bangalore",
  description:
    "PSARA-compliant corporate security guards, executive lobby protection, and access control for IT tech parks and offices in Bangalore.",
  alternates: {
    canonical: "/corporate-security-services-bangalore",
  },
};

export default function CorporateSecurityPage() {
  return (
    <LandingPageTemplate
      eyebrow="CORPORATE & TECH PARK SECURITY"
      headline="Corporate Security Services in Bangalore"
      supportCopy="Disciplined, PSARA-compliant corporate security officers for IT tech parks, Global Capability Centers, and corporate campuses across Bangalore."
      heroImage="/authentic-photos/guard-uniform-cadres.webp"
      heroAlt="Corporate Security Officers in Bangalore"
      urlPath="/corporate-security-services-bangalore"
      breadcrumbName="Corporate Security Services"
      serviceName="Corporate Security Services in Bangalore"
      serviceDescription="Corporate office and IT tech park security guarding, visitor badge management, boom-barrier control, and 24/7 command center supervision in Bangalore."
      defaultSiteType="Corporate Office / Tech Park"
      keyFeatures={[
        "Executive Reception & Turnstile Access Control",
        "Visitor Badge Issuance & Contractor Escort Protocols",
        "Boom-Barrier & Basement Parking Vehicle Screening",
        "Asset & Laptop Movement Register Compliance",
        "Fire Warden Support & Floor Evacuation Drills",
        "Ex-Army & Ex-Air Force Led Field Supervision",
      ]}
      overviewParagraphs={[
        "Corporate offices and IT campuses along Outer Ring Road, Whitefield, Bellandur, and Electronic City require security teams that understand enterprise compliance, SLA accountability, and professional corporate etiquette.",
        "Kingsmen deploys thoroughly verified, smartly uniformed security officers and shift supervisors who integrate seamlessly with your workplace administration team. From managing morning peak-hour turnstile traffic to securing server rooms and late-night shift operations, our personnel follow documented Standard Operating Procedures.",
        "Led by Ex-Army and Ex-Air Force leadership, we back every corporate deployment with regular field inspections, statutory PF/ESI/PSARA compliance, and rapid reliever support.",
      ]}
      deploymentSteps={[
        {
          title: "Campus & Access Audit",
          detail: "We review reception desks, turnstiles, loading docks, server rooms, and basement entry points.",
        },
        {
          title: "SOP & SLA Alignment",
          detail: "We draft site-specific post orders covering visitor badges, asset passes, and night-shift cab escort policies.",
        },
        {
          title: "Background-Verified Induction",
          detail: "Police-verified personnel with strong communication skills are inducted on your access hardware and fire panels.",
        },
        {
          title: "24/7 Supervision & Monthly Reviews",
          detail: "Field officers audit shift handovers and provide monthly compliance and attendance reports to your Admin/Facilities team.",
        },
      ]}
      faqs={[
        {
          q: "Are your corporate security guards PSARA and police verified?",
          a: "Yes. All guards undergo mandatory police verification, address checks, and statutory compliance (PF, ESI, Minimum Wages) required by corporate procurement teams.",
        },
        {
          q: "Can your guards manage digital visitor kiosks and access cards?",
          a: "Yes. Our corporate desk officers are trained to operate visitor management tablets, RFID turnstiles, and boom-barrier systems.",
        },
        {
          q: "Do you provide bilingual or English-speaking lobby guards?",
          a: "Yes. For reception and executive floor posts, we assign well-spoken officers fluent in English, Kannada, and Hindi.",
        },
        {
          q: "Which IT corridors in Bangalore do you serve?",
          a: "We serve tech parks and corporate offices across Outer Ring Road (ORR), Whitefield, Marathahalli, Bellandur, Electronic City, Koramangala, Indiranagar, and Hebbal.",
        },
      ]}
    />
  );
}
