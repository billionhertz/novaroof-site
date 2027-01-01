/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // City pages merged into broader area pages
      { source: "/service-area/bridgewater", destination: "/service-area/harrisonburg", permanent: true },
      { source: "/service-area/waynesboro", destination: "/service-area/staunton", permanent: true },
      { source: "/service-area/hampton", destination: "/service-area/hampton-roads", permanent: true },
      { source: "/service-area/virginia-beach", destination: "/service-area/hampton-roads", permanent: true },
      // Legacy roof-systems URLs from the previous site
      {
        source: "/roof-systems/jamesriver",
        destination: "/projects/james-river-equipment",
        permanent: true,
      },
      {
        source: "/roof-systems/lastrancas",
        destination: "/projects/los-trancas-woodstock",
        permanent: true,
      },
      {
        source: "/roof-systems/familydollar",
        destination: "/projects/family-dollar-china-grove",
        permanent: true,
      },
      // Other old URLs that Google still has on record
      { source: "/sprayfoam-roof-system", destination: "/systems/spray-foam", permanent: true },
      { source: "/tpo-roof-system", destination: "/systems/tpo", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      {
        source: "/articles/top-flat-roofing-materials",
        destination: "/blog/commercial-flat-roof-types-pros-cons",
        permanent: true,
      },
      { source: "/articles/:slug*", destination: "/blog", permanent: true },
      {
        source: "/roof-systems/:slug*",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/experience",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/commercial-roof-maintenance",
        destination: "/services/preventative-maintenance",
        permanent: true,
      },
      // Care Plan URLs that 404 today. The live maintenance page stays put.
      { source: "/care-plan", destination: "/services/roof-care-plan", statusCode: 301 },
      { source: "/care-plans", destination: "/services/roof-care-plan", statusCode: 301 },
      { source: "/roof-care-plan", destination: "/services/roof-care-plan", statusCode: 301 },
      { source: "/roof-care-plans", destination: "/services/roof-care-plan", statusCode: 301 },
      { source: "/services/care-plan", destination: "/services/roof-care-plan", statusCode: 301 },
      { source: "/services/care-plans", destination: "/services/roof-care-plan", statusCode: 301 },
      { source: "/services/roof-care-plans", destination: "/services/roof-care-plan", statusCode: 301 },
      { source: "/preventative-maintenance", destination: "/services/roof-care-plan", statusCode: 301 },
      // Deduplicate systems pages that overlap canonical services pages
      {
        source: "/systems/membrane-restoration",
        destination: "/services/membrane-restoration",
        permanent: true,
      },
      {
        source: "/systems/metal-restoration",
        destination: "/services/metal-roof-restoration",
        permanent: true,
      },
    ];
  },
}

export default nextConfig
