// Crawl paths between services, guides and case studies.
//
// Related links walk each list in a ring (next item, wrapping at the end)
// instead of always picking the first or newest few. That way every page gets
// several internal links, not just the ones at the top of the list.
import { blogPosts, type BlogPost } from "@/lib/blog-data";
import { projects, type Project } from "@/lib/projects-data";

function ringAfter<T extends { slug: string }>(list: T[], slug: string): T[] {
  const i = list.findIndex((item) => item.slug === slug);
  return i === -1 ? list : [...list.slice(i + 1), ...list.slice(0, i)];
}

function takeUnique<T extends { slug: string }>(lists: T[][], count: number): T[] {
  const picked = new Map<string, T>();
  for (const item of lists.flat()) {
    if (picked.size >= count) break;
    picked.set(item.slug, item);
  }
  return [...picked.values()];
}

/** Next posts in the same category, then the next posts overall. */
export function getRelatedPosts(slug: string, count = 3): BlogPost[] {
  const ring = ringAfter(blogPosts, slug);
  const category = blogPosts.find((p) => p.slug === slug)?.category.slug;
  return takeUnique([ring.filter((p) => p.category.slug === category), ring], count);
}

/** Next projects in the same category, then same roof system, then overall. */
export function getRelatedProjects(slug: string, count = 4): Project[] {
  const ring = ringAfter(projects, slug);
  const current = projects.find((p) => p.slug === slug);
  return takeUnique(
    [
      ring.filter((p) => p.category === current?.category),
      ring.filter((p) => p.systemSlug === current?.systemSlug),
      ring,
    ],
    count
  );
}

/** Guides and case studies that belong with each service page. */
const SERVICE_LINKS: Record<string, { guides: string[]; projects: string[] }> = {
  "commercial-roof-repair": {
    guides: [
      "commercial-roof-leak-what-to-do-first",
      "emergency-commercial-roof-repair",
      "how-to-budget-for-commercial-roof-repairs",
      "understanding-flat-roof-drainage-problems-and-solutions",
    ],
    projects: [
      "construction-materials-harrisonburg",
      "spatco-energy-solutions-richmond",
      "strickland-manufacturing-oilville",
    ],
  },
  "preventative-maintenance": {
    guides: [
      "why-preventative-roof-maintenance-saves-you-thousands",
      "seasonal-commercial-roof-maintenance-checklist-virginia",
      "how-to-extend-your-commercial-roofs-lifespan",
      "true-cost-of-ignoring-commercial-roof-maintenance",
    ],
    projects: ["superior-metal-fabricators-richmond", "lynn-haven-baptist-church", "potomac-millwork-woodbridge"],
  },
  "membrane-restoration": {
    guides: [
      "membrane-roof-restoration-epdm-tpo-pvc",
      "what-is-commercial-roof-restoration",
      "environmental-benefits-of-roof-restoration",
      "roof-coatings-silicone-acrylic-polyurethane",
    ],
    projects: ["first-lynnhaven-baptist-church", "one-middlebrook-staunton", "hilton-garden-inn-hampton"],
  },
  "metal-roof-restoration": {
    guides: [
      "metal-roof-restoration-vs-replacement",
      "how-commercial-roof-coatings-save-energy",
      "spray-foam-roofing-benefits-costs",
    ],
    projects: [
      "potomac-creek-drive-fredericksburg",
      "augusta-seed-verona",
      "electric-power-chester",
      "family-dollar-china-grove",
    ],
  },
  "commercial-roof-replacement": {
    guides: [
      "solar-panels-commercial-roof-replacement",
      "tpo-vs-epdm-vs-pvc-which-is-best",
      "commercial-flat-roof-types-pros-cons",
      "what-to-look-for-in-a-commercial-roofing-contractor",
    ],
    projects: [
      "los-trancas-woodstock",
      "oakley-market-lynchburg",
      "recycle-management-early-road-harrisonburg",
      "edinburg-post-office",
    ],
  },
  "roof-inspection": {
    guides: ["understanding-your-commercial-roof-warranty", "commercial-roofing-harrisonburg-local-climate"],
    projects: ["james-river-equipment", "toano-warehouse-spray-foam", "agribusiness-service-ashland"],
  },
};

function bySlug<T extends { slug: string }>(list: T[], slugs: string[]): T[] {
  return slugs.map((slug) => list.find((item) => item.slug === slug)).filter((x): x is T => Boolean(x));
}

export function getLinksForService(serviceSlug: string) {
  const links = SERVICE_LINKS[serviceSlug] ?? { guides: [], projects: [] };
  return { guides: bySlug(blogPosts, links.guides), projects: bySlug(projects, links.projects) };
}

/** The service page a guide belongs to, for the link back. */
export function getServiceSlugForPost(postSlug: string): string | undefined {
  return Object.keys(SERVICE_LINKS).find((slug) => SERVICE_LINKS[slug].guides.includes(postSlug));
}

/** A guide that tells the story of this project, if one links to it. */
export function getGuideForProject(projectSlug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.content.includes(`](/projects/${projectSlug})`));
}
