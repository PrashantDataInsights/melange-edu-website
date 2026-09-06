import type { MetadataRoute } from "next";
import { siteConfig } from "@/src/config/site";
import { resources } from "@/src/data/resources";
import { allServices, getServicePath } from "@/src/data/services";
import { subjects } from "@/src/data/subjects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseRoutes = [
    "",
    "/services",
    "/subjects",
    "/resources",
    "/samples",
    "/blog",
    "/assignment-help-australia",
    "/about-us",
    "/contact",
    "/faqs",
    "/academic-integrity",
    "/privacy-policy",
    "/terms",
  ];

  const routes = [
    ...baseRoutes.map((route) => `${siteConfig.siteUrl}${route}`),
    ...allServices().map(({ category, slug }) => `${siteConfig.siteUrl}${getServicePath(category.slug, slug)}`),
    ...subjects.map((subject) => `${siteConfig.siteUrl}/subjects/${subject.slug}`),
    ...resources.map((resource) => `${siteConfig.siteUrl}/resources/${resource.slug}`),
  ];

  return routes.map((url, index) => ({
    url,
    lastModified: new Date(),
    changeFrequency: index === 0 ? "weekly" : "monthly",
    priority: index === 0 ? 1 : 0.72,
  }));
}
