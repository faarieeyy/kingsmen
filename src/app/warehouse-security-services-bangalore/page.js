import LandingPageTemplate from "@/components/templates/LandingPageTemplate";

export const metadata = {
  title: "Warehouse Security Services in Bangalore",
  description:
    "24/7 warehouse, dark-store, and logistics hub security in Bangalore. Dock seal checks, inventory loss prevention, and perimeter guarding.",
  alternates: {
    canonical: "/warehouse-security-services-bangalore",
  },
};

export default function WarehouseSecurityPage() {
  return (
    <LandingPageTemplate
      eyebrow="WAREHOUSE & LOGISTICS SECURITY"
      headline="Warehouse Security Services in Bangalore"
      supportCopy="Dock-door seal verification, inward/outward manifest checks, and 24/7 perimeter guarding for warehouses, cold storages, and e-commerce dark stores in Bangalore."
      heroImage="/authentic-photos/guard-uniform-cadres.webp"
      heroAlt="Warehouse Security Guards in Bangalore"
      urlPath="/warehouse-security-services-bangalore"
      breadcrumbName="Warehouse Security Services"
      serviceName="Warehouse & Logistics Security Services in Bangalore"
      serviceDescription="24/7 warehouse security guards, loading-bay monitoring, truck seal verification, and shrinkage prevention for logistics hubs and dark stores in Bangalore."
      defaultSiteType="Warehouse / Logistics Hub"
      keyFeatures={[
        "Loading Bay, Dock-Door & Truck Seal Number Verification",
        "Inward / Outward Manifest & Dispatch Register Auditing",
        "Worker & Loader Entry/Exit Screening",
        "24/7 Perimeter Patrolling & High-Value Cage Guarding",
        "CCTV Control Room Monitoring & Night-Shift Supervision",
        "Fire Safety & Hazardous Goods Protocol Support",
      ]}
      overviewParagraphs={[
        "Warehouses, 3PL fulfillment centers, and e-commerce dark stores across Bangalore handle high-value, fast-moving inventory 24 hours a day. Even minor lapses at loading docks or dispatch gates can lead to significant shrinkage.",
        "Kingsmen deploys alert, process-oriented warehouse security teams trained in truck seal verification, manifest matching, and worker bag/metal-detector screening. We secure logistics hubs across Whitefield, Hoskote, Peenya, Bommasandra, Nelamangala, and Electronic City.",
        "Combined with our verified warehouse manpower and CCTV surveillance services, Kingsmen gives supply-chain managers a single accountable partner for both security and floor operations.",
      ]}
      deploymentSteps={[
        {
          title: "Dock & Perimeter Risk Assessment",
          detail: "We inspect loading bays, high-value cages, dispatch gates, and blind spots around yard parking.",
        },
        {
          title: "Manifest & Seal-Check SOPs",
          detail: "We establish strict seal-number logging, vehicle entry passes, and shift-handover checklists.",
        },
        {
          title: "Verified Guard & Supervisor Induction",
          detail: "Guards experienced in logistics registers and night-shift vigilance are inducted on site.",
        },
        {
          title: "24/7 Field Audits & Shrinkage Reporting",
          detail: "Surprise night checks and daily incident logs keep dock operations tight and accountable.",
        },
      ]}
      faqs={[
        {
          q: "Do your warehouse guards check truck seals and dispatch manifests?",
          a: "Yes. Checking intact seal numbers, matching vehicle numbers against dispatch manifests, and logging inward/outward timings are core parts of our warehouse SOP.",
        },
        {
          q: "Can you secure 24/7 e-commerce dark stores and quick-commerce hubs?",
          a: "Yes. We provide rotational 24/7 guarding for dark stores and micro-fulfillment centers across Bangalore.",
        },
        {
          q: "Do you provide warehouse loaders and packers along with security?",
          a: "Yes. Through our Manpower Service, we supply verified warehouse pickers, packers, and loading crews.",
        },
        {
          q: "How do you prevent guard complacency on overnight warehouse shifts?",
          a: "Our mobile field officers conduct unannounced night visits and verify patrol logs across every shift.",
        },
      ]}
    />
  );
}
