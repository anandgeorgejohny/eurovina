import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { DESTINATIONS } from "@/data/destinations";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/destinations",
    "/services",
    "/services/unskilled-work-permits",
    "/services/skilled-worker-programs",
    "/services/schengen-visa",
    "/services/student-visas-and-admissions",
    "/services/employment-visa-assistance",
    "/services/other-visa-consultation",
    "/about",
    "/track-status",
    "/contact",
    "/privacy-policy",
    "/terms-conditions",
  ].map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const destinationRoutes = DESTINATIONS.map((dest) => ({
    url: `${SITE.url}/destinations/${dest.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: dest.featured ? 0.9 : 0.7,
  }));

  return [...staticRoutes, ...destinationRoutes];
}
