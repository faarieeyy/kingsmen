import LandingPageTemplate from "@/components/templates/LandingPageTemplate";

export const metadata = {
  title: "Corporate & Background Investigation Services in Bangalore",
  description:
    "Confidential corporate investigation, employee background verification, asset due diligence, and internal fraud/theft enquiry services in Bangalore.",
  alternates: {
    canonical: "/services/investigation",
  },
};

export default function InvestigationServicePage() {
  return (
    <LandingPageTemplate
      eyebrow="CORPORATE & RISK INTELLIGENCE"
      headline="Investigation Services in Bangalore"
      supportCopy="Confidential corporate investigations, background verification, internal shrinkage enquiries, and risk due diligence led by our Chief Investigation Officer in Bangalore."
      heroImage="/authentic-photos/boardroom-executive-strategy.webp"
      heroAlt="Kingsmen Corporate Investigation Services in Bangalore"
      urlPath="/services/investigation"
      breadcrumbName="Investigation Services"
      serviceName="Corporate & Background Investigation Services in Bangalore"
      serviceDescription="Confidential corporate investigations, pre-employment background checks, pilferage enquiries, and risk due diligence in Bangalore."
      defaultSiteType="Corporate Office / Tech Park"
      keyFeatures={[
        "Corporate Fraud, Pilferage & Internal Shrinkage Enquiries",
        "Pre-Employment & Vendor Background Verification",
        "Asset, Warehouse & Supply-Chain Leakage Audits",
        "Confidential Due Diligence & Fact-Finding Reports",
        "Incident Reconstruction & CCTV Evidence Review",
        "Led by Experienced Chief Investigation Leadership",
      ]}
      overviewParagraphs={[
        "Unexplained inventory shrinkage, internal policy breaches, vendor collusion, or unverified hires can quietly cost organizations far more than perimeter security incidents. Kingsmen's Investigation division provides discreet, fact-based enquiries for corporate, industrial, and residential clients across Bangalore.",
        "Headed by our Vice President & Chief Investigation Officer (Mr. Sudheendra Rao), our investigation team combines field intelligence, physical verification, and structured documentation to help management uncover root causes and prevent repeat losses.",
        "All assignments are handled under strict confidentiality protocols, delivering clear, evidence-backed findings that your leadership, HR, or legal teams can act upon.",
      ]}
      deploymentSteps={[
        {
          title: "Confidential Scoping & NDA",
          detail: "We review your concern, scope, and confidentiality requirements with senior decision-makers.",
        },
        {
          title: "Evidence & Field Verification",
          detail: "Our investigation team conducts discreet on-ground checks, record reviews, and interviews.",
        },
        {
          title: "Root-Cause & Vulnerability Analysis",
          detail: "We identify operational gaps, collusion points, or process weaknesses.",
        },
        {
          title: "Structured Findings & Prevention Plan",
          detail: "You receive a documented report with actionable security and SOP recommendations.",
        },
      ]}
      faqs={[
        {
          q: "What types of investigations does Kingsmen handle?",
          a: "We handle corporate shrinkage and pilferage enquiries, pre-employment and vendor background verification, warehouse/supply-chain leakage audits, and confidential fact-finding assignments.",
        },
        {
          q: "How is confidentiality maintained during an investigation?",
          a: "Assignments are restricted to need-to-know senior investigators and reported directly to your designated leadership or legal contact.",
        },
        {
          q: "Do you conduct background checks for corporate and warehouse staff?",
          a: "Yes. We verify identity, residential history, prior employment references, and compliance records for critical hires and vendor personnel.",
        },
        {
          q: "Can investigation findings be paired with physical guarding upgrades?",
          a: "Yes. Following an enquiry, we can deploy trained security guards, gate-control SOPs, or CCTV monitoring to close identified vulnerabilities.",
        },
      ]}
    />
  );
}
