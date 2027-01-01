import type { MetadataRoute } from "next";
import { SERVICE_AREA_CITY_SLUGS } from "@/lib/cities-data";
import { services } from "@/lib/services-data";
import { roofSystems } from "@/lib/roof-systems-data";
import { blogPosts } from "@/lib/blog-data";
import { projects } from "@/lib/projects-data";
import { COMPANY } from "@/lib/data/company";

// Fixed site-wide fallback date. Google distrusts sitemaps whose <lastmod>
// changes on every fetch, so we never derive lastModified from the current
// time — only from real, stable content dates or this constant.
const SITE_LAST_UPDATED = "2026-09-09";

// Real dates of the last significant change per page type. Update these when
// the content, structured data or links on that page type actually change.
const HOME_LAST_UPDATED = "2026-11-13"; // real job photos
const AREA_PAGES_LAST_UPDATED = "2026-10-28"; // rebuilt around local projects
const LINKED_PAGES_LAST_UPDATED = "2027-01-01"; // related projects, guides and services added

const latest = (a: string, b: string) => (a > b ? a : b);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY.url;

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: HOME_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/get-quote`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/roof-assessment`,
      lastModified: "2026-12-01",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/roof-care-plan`,
      lastModified: "2026-12-01",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/systems`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/service-area`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];

  // Service pages
  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: LINKED_PAGES_LAST_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Roof system pages
  const roofSystemPages: MetadataRoute.Sitemap = roofSystems.map((system) => ({
    url: `${baseUrl}/systems/${system.slug}`,
    lastModified: SITE_LAST_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Location pages
  const locationPages: MetadataRoute.Sitemap = SERVICE_AREA_CITY_SLUGS.map((slug) => ({
    url: `${baseUrl}/service-area/${slug}`,
    lastModified: AREA_PAGES_LAST_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Blog post pages — published date, or the last significant change if later
  const blogPostPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: latest(post.publishedDate, LINKED_PAGES_LAST_UPDATED),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Project case study pages — when the page changed, not when the job was done
  const projectPages: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: LINKED_PAGES_LAST_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [
    ...staticPages,
    ...servicePages,
    ...roofSystemPages,
    ...locationPages,
    ...blogPostPages,
    ...projectPages,
  ];
}
