import { Project, StrapiResponse } from "@/components/common/types";

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

/**
 * Fetch featured projects from Strapi
 */
export async function getFeaturedProjects(): Promise<Project[]> {
  try {
    const url = `${STRAPI_URL}/api/projects?filters[isFeatured][$eq]=true&sort=sortOrder&populate=image`;

    console.log("Fetching from URL:", url);

    const response = await fetch(url, {
      cache: "no-store", // For dynamic data
      // Alternative: cache: 'force-cache' for static data
      // Alternative: next: { revalidate: 60 } for ISR
    });

    if (!response.ok) {
      console.error(
        `Failed to fetch projects: ${response.status} ${response.statusText}`
      );
      return [];
    }

    const data: StrapiResponse<Project[]> = await response.json();
    console.log("API Response:", data);

    return data.data || [];
  } catch (error) {
    console.error("Error fetching featured projects:", error);
    return [];
  }
}

/**
 * Fetch all projects from Strapi
 */
export async function getAllProjects(): Promise<Project[]> {
  try {
    const url = `${STRAPI_URL}/api/projects?sort=sortOrder&populate=image`;

    const response = await fetch(url, {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(
        `Failed to fetch projects: ${response.status} ${response.statusText}`
      );
      return [];
    }

    const data: StrapiResponse<Project[]> = await response.json();
    return data.data || [];
  } catch (error) {
    console.error("Error fetching all projects:", error);
    return [];
  }
}

/**
 * Fetch project by slug
 */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const url = `${STRAPI_URL}/api/projects?filters[slug][$eq]=${slug}&populate=image`;

    const response = await fetch(url, {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(
        `Failed to fetch project: ${response.status} ${response.statusText}`
      );
      return null;
    }

    const data: StrapiResponse<Project[]> = await response.json();
    return data.data[0] || null;
  } catch (error) {
    console.error("Error fetching project by slug:", error);
    return null;
  }
}
