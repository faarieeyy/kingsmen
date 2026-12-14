import { siteConfig } from "@/lib/siteConfig";

const routes = [
  "/",
  "/services",
  "/services/security-service",
  "/services/facility-management",
  "/services/investigation",
  "/services/geriatric-service",
  "/services/cctv",
  "/services/man-power",
  "/industries",
  "/apartment-security-services-bangalore",
  "/commercial-security-services-bangalore",
  "/corporate-security-services-bangalore",
  "/hospital-security-services-bangalore",
  "/industrial-security-services-bangalore",
  "/school-security-services-bangalore",
  "/warehouse-security-services-bangalore",
  "/security-audit-bangalore",
  "/security-services-bangalore",
  "/security-guards-bangalore",
  "/facility-management-bangalore",
  "/housekeeping-services-bangalore",
  "/about-us",
  "/team",
  "/gallery",
  "/contact",
  "/faq",
  "/blog",
  "/privacy-policy",
  "/terms",
];

export default function sitemap() {
  const now = new Date();
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1.0 : route.startsWith("/services") ? 0.9 : 0.8,
  }));
}
