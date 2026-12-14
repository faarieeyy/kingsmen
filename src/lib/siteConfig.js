export const siteConfig = {
  name: "Kingsmen (IND) Services Private Limited",
  shortName: "Kingsmen Security",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://kingsmensecurity.in",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@kingsmensecurity.in",
  centralPhone: process.env.NEXT_PUBLIC_CENTRAL_PHONE || "+91 99161 07029",
  centralPhoneTel: process.env.NEXT_PUBLIC_CENTRAL_PHONE_TEL || "+919916107029",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919916107029",
  address: {
    streetAddress:
      process.env.NEXT_PUBLIC_STREET_ADDRESS ||
      "Novel MSR Office, Marathahalli Outer Ring Road, Marathahalli",
    locality: "Bengaluru",
    region: "Karnataka",
    postalCode: "560037",
    country: "IN",
    full:
      process.env.NEXT_PUBLIC_FULL_ADDRESS ||
      "Novel MSR Office, Marathahalli Outer Ring Road, Marathahalli, Bengaluru - 560037, Karnataka",
  },
  psaraLicence: process.env.NEXT_PUBLIC_PSARA_LICENCE || "PSARA Licence (Karnataka) — Update in siteConfig",
  isoCertificate: process.env.NEXT_PUBLIC_ISO_CERT || "ISO 9001:2015 Certified",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  serviceAreas: [
    "Marathahalli",
    "Whitefield",
    "Outer Ring Road (ORR)",
    "Electronic City",
    "Koramangala",
    "Indiranagar",
    "HSR Layout",
    "Hebbal",
    "Yelahanka",
    "Peenya Industrial Area",
    "Bommasandra",
    "Bellandur",
  ],
};
