// next-sitemap.config.js
/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: process.env.NEXT_PUBLIC_WEBSITE_URL || "https://innovaft.com",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: "daily",
  priority: 0.7,
  sitemapSize: 5000,
  exclude: ["/admin/*", "/api/*", "/_next/*", "/404", "/500"],
  alternateRefs: [
    {
      href: "https://innovaft.com",
      hreflang: "en",
    },
  ],
  transform: async (config, path) => {
    // Define route priorities
    const routeConfigs = {
      "/": { priority: 1.0, changefreq: "daily" },
      "/book-a-free-demo": { priority: 0.9, changefreq: "weekly" },
      "/request-a-call": { priority: 0.9, changefreq: "weekly" },
      "/contact": { priority: 0.8, changefreq: "weekly" },
      "/learn": { priority: 0.8, changefreq: "weekly" },
      "/privacy-policy": { priority: 0.4, changefreq: "yearly" },
      "/terms-and-conditions": { priority: 0.4, changefreq: "yearly" },
    };

    // Get config for current path or use defaults
    const routeConfig = routeConfigs[path] || {
      priority: 0.7,
      changefreq: "monthly",
    };

    return {
      loc: path,
      changefreq: routeConfig.changefreq,
      priority: routeConfig.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      alternateRefs: config.alternateRefs ?? [],
    };
  },
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api", "/admin"],
      },
    ],
    additionalSitemaps: [],
  },
  autoLastmod: true,
  sourceDir: ".next",
  outDir: "public",
};

module.exports = config;
