import LandingPageTemplate from "@/components/templates/LandingPageTemplate";

export const metadata = {
  title: "Apartment Security Services in Bangalore",
  description:
    "PSARA-compliant gated community and apartment security services in Bangalore. 24/7 gate control, MyGate/NoBrokerHood visitor verification, and night patrolling.",
  alternates: {
    canonical: "/apartment-security-services-bangalore",
  },
};

export default function ApartmentSecurityPage() {
  return (
    <LandingPageTemplate
      eyebrow="APARTMENT & GATED COMMUNITY SECURITY"
      headline="Apartment Security Services in Bangalore"
      supportCopy="24/7 gate control, digital visitor verification, and disciplined night patrolling for residential apartments and gated communities across Bangalore."
      heroImage="/authentic-photos/guard-profile-lineup.webp"
      heroAlt="Kingsmen Apartment Security Guards in Bangalore"
      urlPath="/apartment-security-services-bangalore"
      breadcrumbName="Apartment Security Services"
      serviceName="Apartment & Gated Community Security Services in Bangalore"
      serviceDescription="PSARA-compliant residential security guards, gate management, and night patrol supervision for apartment complexes and villa communities across Bangalore."
      defaultSiteType="Residential Apartment / Gated Community"
      keyFeatures={[
        "Digital Visitor Management Integration (MyGate, NoBrokerHood, Adda)",
        "24/7 Main Gate, Basement & Tower Lobby Access Control",
        "Scheduled Night Patrolling & Perimeter Boundary Checks",
        "Delivery, Cab & Vendor Verification Protocols",
        "Fire Safety, Lift Rescue & Medical Emergency First Response",
        "Courteous, Uniformed Interaction with Residents & Guests",
      ]}
      overviewParagraphs={[
        "Securing a residential apartment complex or villa community in Bangalore requires balancing strict access control with courteous hospitality for residents, senior citizens, and children. At Kingsmen, our residential security teams are trained to manage high daily footfall from delivery riders, domestic staff, and visitors without creating gate bottlenecks.",
        "Whether your RWA manages a 150-unit apartment in Marathahalli or a multi-tower township along Whitefield, Outer Ring Road, Sarjapur Road, or Hebbal, our guards operate with clear post orders, digital attendance, and unannounced night checks by our mobile field officers.",
        "Every guard deployed to a residential site undergoes police verification, background checks, and soft-skills induction covering emergency escalation, basement parking monitoring, and CCTV room coordination.",
      ]}
      deploymentSteps={[
        {
          title: "On-Site Gate & Perimeter Walkthrough",
          detail: "Our operations team inspects entry/exit gates, basement ramps, boundary walls, and CCTV blind spots.",
        },
        {
          title: "RWA Post-Order & Shift Planning",
          detail: "We map 8-hour or 12-hour shifts, gate-pass rules, and delivery holding zones with your managing committee.",
        },
        {
          title: "Verified Induction & App Training",
          detail: "Police-verified guards are inducted on your visitor app (MyGate/NoBrokerHood) and emergency contact matrix.",
        },
        {
          title: "24/7 Field Supervision & Relievers",
          detail: "Dedicated field officers conduct surprise night inspections and provide standby relievers for zero post vacancies.",
        },
      ]}
      faqs={[
        {
          q: "Are your apartment security guards trained on MyGate and NoBrokerHood?",
          a: "Yes. All guards assigned to gated communities are trained on smartphone-based visitor management apps including MyGate, NoBrokerHood, and Adda before deployment.",
        },
        {
          q: "How do you handle night-shift alertness in residential complexes?",
          a: "Our Bangalore field officers conduct unannounced night patrols and surprise checks across residential sites, supported by our 24/7 command center.",
        },
        {
          q: "What happens if a regular gate guard takes leave?",
          a: "Kingsmen maintains a trained pool of standby relievers in each Bangalore zone so your apartment gate is never left unmanned.",
        },
        {
          q: "Which Bangalore residential areas do you cover?",
          a: "We serve apartments and villa communities across Whitefield, Marathahalli, Outer Ring Road, Bellandur, Sarjapur Road, Koramangala, Indiranagar, Electronic City, Hebbal, and Yelahanka.",
        },
      ]}
    />
  );
}
