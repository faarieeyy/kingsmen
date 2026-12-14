import LandingPageTemplate from "@/components/templates/LandingPageTemplate";

export const metadata = {
  title: "School Security Services in Bangalore",
  description:
    "Police-verified school and college campus security guards in Bangalore. Student safety, parent/visitor ID verification, and bus-bay traffic control.",
  alternates: {
    canonical: "/school-security-services-bangalore",
  },
};

export default function SchoolSecurityPage() {
  return (
    <LandingPageTemplate
      eyebrow="EDUCATIONAL CAMPUS SECURITY"
      headline="School Security Services in Bangalore"
      supportCopy="Police-verified, child-safe campus security guards for schools, colleges, and international campuses across Bangalore."
      heroImage="/authentic-photos/guard-profile-lineup.webp"
      heroAlt="School and Campus Security Guards in Bangalore"
      urlPath="/school-security-services-bangalore"
      breadcrumbName="School Security Services"
      serviceName="School & College Security Services in Bangalore"
      serviceDescription="Verified educational campus security guards, parent/visitor ID verification, school bus-bay traffic management, and 24/7 perimeter protection in Bangalore."
      defaultSiteType="School / Educational Campus"
      keyFeatures={[
        "100% Police-Verified & Background-Checked Campus Guards",
        "Strict Parent, Guardian & Vendor ID Verification at Gates",
        "Morning & Afternoon School Bus-Bay Traffic Control",
        "Female Security Guards for Girls' Corridors & Restroom Zones",
        "24/7 Campus Perimeter, Lab & Auditorium Protection",
        "First-Aid & Emergency Evacuation Drill Readiness",
      ]}
      overviewParagraphs={[
        "Parents and school trustees in Bangalore rightly expect zero compromise on student safety. Educational campuses require guards who are thoroughly background-checked, attentive during chaotic drop-off and pick-up windows, and respectful toward students, teachers, and parents.",
        "Kingsmen deploys police-verified male and female security personnel to international schools, PU colleges, and university campuses across Whitefield, Marathahalli, Sarjapur Road, Yelahanka, and Koramangala.",
        "From managing school-bus boarding queues and verifying parent pick-up cards to securing campus boundaries after hours, our teams follow child-safety protocols and coordinate directly with school principals and transport heads.",
      ]}
      deploymentSteps={[
        {
          title: "Campus Safety & Traffic Walkthrough",
          detail: "We review student entry gates, bus bays, blind-spot corridors, and boundary walls.",
        },
        {
          title: "Child-Safety SOP & Pick-Up Rules",
          detail: "We formalize visitor badge rules, vendor entry windows, and authorized guardian pick-up checks.",
        },
        {
          title: "Police-Verified Guard Deployment",
          detail: "Only thoroughly verified male and female guards briefed on child-safe conduct are assigned to schools.",
        },
        {
          title: "Daily Attendance & Principal Reviews",
          detail: "Field officers audit morning/afternoon peak gates and report directly to campus administration.",
        },
      ]}
      faqs={[
        {
          q: "Are all school security guards police verified?",
          a: "Yes. Every guard deployed to a school or college undergoes mandatory police verification, address checks, and reference verification prior to site induction.",
        },
        {
          q: "Do you provide female security guards for schools?",
          a: "Yes. We deploy trained female guards for main gates, girls' washroom corridors, and campus infirmary/escort duties.",
        },
        {
          q: "Can your guards manage morning and afternoon school-bus traffic?",
          a: "Yes. Our guards are trained in safe pedestrian crossing, parent vehicle queuing, and bus-bay coordination.",
        },
        {
          q: "Do you also provide school housekeeping and campus maintenance?",
          a: "Yes. Kingsmen offers verified campus housekeeping and facility management alongside school security.",
        },
      ]}
    />
  );
}
