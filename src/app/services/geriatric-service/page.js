import LandingPageTemplate from "@/components/templates/LandingPageTemplate";

export const metadata = {
  title: "Geriatric & Patient Care Services in Bangalore",
  description:
    "Compassionate, background-verified eldercare, post-operative patient assistance, and home nursing support in Bangalore.",
  alternates: {
    canonical: "/services/geriatric-service",
  },
};

export default function GeriatricServicePage() {
  return (
    <LandingPageTemplate
      eyebrow="SPECIALIZED ELDERCARE & PATIENT SUPPORT"
      headline="Geriatric & Patient Care Services in Bangalore"
      supportCopy="Trained, compassionate, and background-verified caregivers for senior citizens, post-operative recovery, and assisted living support across Bangalore."
      heroImage="/services-images/geriatric.webp"
      heroAlt="Geriatric and Patient Care Services in Bangalore"
      urlPath="/services/geriatric-service"
      breadcrumbName="Geriatric Service"
      serviceName="Geriatric & Patient Care Services in Bangalore"
      serviceDescription="Dedicated in-home eldercare, mobility assistance, medication reminders, post-operative care, and assisted-living support in Bangalore."
      defaultSiteType="Other Facility"
      keyFeatures={[
        "Dedicated 12-Hour & 24-Hour In-Home Eldercare Attendants",
        "Post-Operative & Hospital Discharge Recovery Support",
        "Mobility, Physiotherapy & Daily Hygiene Assistance",
        "Timely Medication Reminders & Vitals Monitoring",
        "100% Police & Background Verified Caregivers",
        "Regular Care Supervisor Check-Ins for Families",
      ]}
      overviewParagraphs={[
        "Caring for aging parents or recovering family members in a fast-paced city like Bangalore requires trustworthy, patient, and well-trained support at home. Kingsmen's Geriatric Care division provides background-verified caregivers who treat seniors with dignity and warmth.",
        "Whether your family needs daytime companionship and mobility assistance in Indiranagar or round-the-clock post-surgical care in Whitefield, Marathahalli, or Koramangala, we match caregivers based on patient needs and language comfort.",
        "Every caregiver is supervised by our operations desk with regular family check-ins and standby replacement support so your loved ones are never left unattended.",
      ]}
      deploymentSteps={[
        {
          title: "Care Need Assessment",
          detail: "We discuss mobility level, medical routines, language preference, and shift hours with your family.",
        },
        {
          title: "Caregiver Matching",
          detail: "We assign a verified, trained attendant suited to the senior's comfort and care requirements.",
        },
        {
          title: "Home Induction & Routine Setup",
          detail: "Our coordinator aligns medication schedules, meal support, and emergency contacts on day one.",
        },
        {
          title: "Ongoing Supervision & Relief",
          detail: "Regular check-ins and backup caregiver availability ensure uninterrupted care.",
        },
      ]}
      faqs={[
        {
          q: "Are your geriatric caregivers background and police verified?",
          a: "Yes. Every caregiver undergoes strict identity, address, and police verification before assignment to any home or care facility.",
        },
        {
          q: "Do you offer both 12-hour day/night shifts and 24-hour live-in care?",
          a: "Yes. Families can choose 12-hour daytime, 12-hour overnight, or 24-hour continuous care plans.",
        },
        {
          q: "What tasks do geriatric care attendants assist with?",
          a: "Attendants assist with bathing, grooming, mobility, feeding, medication reminders, vitals logging, and companionship—and coordinate with doctors or family during emergencies.",
        },
        {
          q: "Which Bangalore neighborhoods do you cover?",
          a: "We provide home eldercare across Marathahalli, Whitefield, Indiranagar, Koramangala, HSR Layout, Jayanagar, Hebbal, and Yelahanka.",
        },
      ]}
    />
  );
}
