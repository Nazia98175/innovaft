// lib/strapi.ts
const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN || "";

interface StrapiResponse<T> {
  data: T;
  meta: any;
}

interface StrapiImage {
  id: number;
  documentId: string;
  url: string;
  alternativeText?: string;
  width: number;
  height: number;
  formats?: any;
}

// ✅ Strapi 5 structure with correct field names
interface StrapiSeoPage {
  id: number;
  documentId: string;
  slug: string;

  // Component: seo.metadata (field name: Seo)
  Seo: {
    id: number;
    title: string;
    description: string;
    keywords?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: StrapiImage;
    ogImageAlt?: string;
    twitterTitle?: string;
    twitterDescription?: string;
  };

  // Schema Fields
  schemaName?: string;
  schemaDescription?: string;

  // Hero Fields
  heroBadge: string;
  heroTopText: string;
  heroMainPart1: string;
  heroHighlight: string;
  heroMainPart2: string;
  heroLocationText?: string;
  heroDescription: string;

  // Component: seo.seohero-stats (field name: Stats)
  Stats: Array<{
    id: number;
    label: string;
    sub: string;
  }>;

  // ✅ Component: seo.why-we-best (field name: WhyWeBest - CAPITALIZED!)
  WhyWeBest?: {
    id: number;
    whyWeBestTitle: string;
    whyWeBestDescription: string;
    whyWeBestBottomText?: string;
  };

  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface SeoPageData {
  slug: string;
  seo: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
    ogImageAlt: string;
    twitterTitle: string;
    twitterDescription: string;
  };
  schema: {
    name: string;
    description: string;
    url: string;
  };
  hero: {
    badge: string;
    topText: string;
    mainHeading: {
      part1: string;
      highlight: string;
      part2: string;
    };
    locationText: string;
    description: string;
    stats: Array<{
      label: string;
      sub: string;
    }>;
  };
  whyWeBest: {
    title: string;
    description: string;
    bottomText?: string;
  };
}

function getImageUrl(image: StrapiImage | undefined): string {
  if (!image?.url) {
    return "https://innovaft.com/images/open-graph-innovaft.png";
  }

  const url = image.url;

  if (url.startsWith("/")) {
    return `${STRAPI_URL}${url}`;
  }

  return url;
}

export async function getSeoPageBySlug(
  slug: string
): Promise<SeoPageData | null> {
  try {
    const url = `${STRAPI_URL}/api/seo-pages?filters[slug][$eq]=${slug}&populate[Seo][populate]=ogImage&populate[Stats]=*&populate[WhyWeBest]=*`;

    console.log("🔍 Fetching:", url);

    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${STRAPI_TOKEN}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    console.log("📡 Response status:", res.status);

    if (!res.ok) {
      const errorText = await res.text();
      console.error("❌ API Error:", errorText);
      return null;
    }

    const json: StrapiResponse<StrapiSeoPage[]> = await res.json();

    if (!json.data || json.data.length === 0) {
      console.log("⚠️ No data found for slug:", slug);
      return null;
    }

    const page = json.data[0];

    console.log("✅ Page found:", page.slug);
    console.log("📦 WhyWeBest data:", JSON.stringify(page.WhyWeBest, null, 2));

    return {
      slug: page.slug,
      seo: {
        title: page.Seo.title,
        description: page.Seo.description,
        keywords: page.Seo.keywords || "",
        ogTitle: page.Seo.ogTitle || page.Seo.title,
        ogDescription: page.Seo.ogDescription || page.Seo.description,
        ogImage: getImageUrl(page.Seo.ogImage),
        ogImageAlt: page.Seo.ogImageAlt || page.Seo.title,
        twitterTitle: page.Seo.twitterTitle || page.Seo.title,
        twitterDescription: page.Seo.twitterDescription || page.Seo.description,
      },
      schema: {
        name: page.schemaName || page.Seo.title,
        description: page.schemaDescription || page.Seo.description,
        url: `https://innovaft.com/${page.slug}`,
      },
      hero: {
        badge: page.heroBadge,
        topText: page.heroTopText,
        mainHeading: {
          part1: page.heroMainPart1,
          highlight: page.heroHighlight,
          part2: page.heroMainPart2,
        },
        locationText:
          page.heroLocationText ||
          "Located in Red Square Market, Railway Road, Hisar",
        description: page.heroDescription,
        stats: page.Stats.map((stat) => ({
          label: stat.label,
          sub: stat.sub,
        })),
      },
      // ✅ Fixed mapping with correct field names
      whyWeBest:
        page.WhyWeBest && page.WhyWeBest.whyWeBestTitle
          ? {
              title: page.WhyWeBest.whyWeBestTitle,
              description: page.WhyWeBest.whyWeBestDescription,
              bottomText: page.WhyWeBest.whyWeBestBottomText,
            }
          : {
              title: "Why Innovaft is the Best Coding Institute?",
              description:
                "We don't just teach coding — we transform students into job-ready professionals through practical, industry-aligned training.",
              bottomText: "Join 500+ students who chose our institute",
            },
    };
  } catch (error) {
    console.error("❌ Error fetching SEO page:", error);
    return null;
  }
}

export async function getAllSeoPageSlugs(): Promise<string[]> {
  try {
    const url = `${STRAPI_URL}/api/seo-pages?fields[0]=slug`;

    console.log("🔍 Fetching slugs from:", url);

    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${STRAPI_TOKEN}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("Failed to fetch slugs:", res.status);
      return [];
    }

    const json: StrapiResponse<StrapiSeoPage[]> = await res.json();

    if (!json.data || !Array.isArray(json.data)) {
      return [];
    }

    const slugs = json.data
      .filter((page) => page?.slug)
      .map((page) => page.slug);

    console.log("✅ Found slugs:", slugs);

    return slugs;
  } catch (error) {
    console.error("Error fetching slugs:", error);
    return [];
  }
}
