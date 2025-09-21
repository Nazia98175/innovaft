import {
  Project,
  MarketingProject,
  StrapiResponse,
  StrapiMarketingProject,
} from '@/components/common/types'
import HomePage from '@/components/marketing/HomePage'

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'

// Transform Strapi marketing project data to frontend format with better error handling
function transformStrapiMarketingProject(
  strapiProject: StrapiMarketingProject,
): MarketingProject {
  return {
    id: strapiProject.id,
    title: strapiProject.title || 'Untitled Project',
    description: strapiProject.description || 'No description available',
    date: strapiProject.date || new Date().toLocaleDateString(), // Fallback to current date
    image: strapiProject.image ? `${STRAPI_URL}${strapiProject.image.url}` : '', // Handle missing image
    miniImages:
      strapiProject.miniImages?.map((img) => `${STRAPI_URL}${img.url}`) || [],
    projectUrl: strapiProject.projectUrl,
    isFeatured: strapiProject.isFeatured || false,
    sortOrder: strapiProject.sortOrder || 0,
    category: strapiProject.category || 'Frontend Development', // Updated from status
  }
}

// Server-side data fetching function for regular projects
async function fetchProjects(): Promise<{
  projects: Project[]
  error: string | null
}> {
  try {
    const response = await fetch(
      `${STRAPI_URL}/api/projects?filters[isFeatured][$eq]=true&sort=sortOrder&populate=image`,
      {
        next: { revalidate: 300 }, // Revalidate every 5 minutes
        headers: {
          'Content-Type': 'application/json',
        },
      },
    )

    if (!response.ok) {
      throw new Error(`Failed to fetch projects: ${response.status}`)
    }

    const data = await response.json()
    return {
      projects: data.data || [],
      error: null,
    }
  } catch (err) {
    console.error('Error fetching projects:', err)
    return {
      projects: [],
      error: err instanceof Error ? err.message : 'Failed to load projects',
    }
  }
}

// Server-side data fetching function for marketing projects
async function fetchMarketingProjects(): Promise<{
  marketingProjects: MarketingProject[]
  error: string | null
}> {
  try {
    // Updated API call with proper populate syntax
    const apiUrl = `${STRAPI_URL}/api/marketing-projects?sort=sortOrder:asc&populate=*`

    console.log(apiUrl, 'message')

    const response = await fetch(apiUrl, {
      next: { revalidate: 300 }, // Revalidate every 5 minutes
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch marketing projects: ${response.status}`)
    }

    const data: StrapiResponse<StrapiMarketingProject[]> = await response.json()

    if (!data.data || data.data.length === 0) {
      return {
        marketingProjects: [],
        error: null,
      }
    }

    const transformedProjects = data.data.map(transformStrapiMarketingProject)

    return {
      marketingProjects: transformedProjects,
      error: null,
    }
  } catch (err) {
    console.error('Error fetching marketing projects:', err)
    return {
      marketingProjects: [],
      error:
        err instanceof Error
          ? err.message
          : 'Failed to load marketing projects',
    }
  }
}

export default async function Page() {
  // Fetch both regular projects and marketing projects in parallel
  const [
    { projects, error: projectsError },
    { marketingProjects, error: marketingProjectsError },
  ] = await Promise.all([fetchProjects(), fetchMarketingProjects()])

  const domain = process.env.NEXT_PUBLIC_WEBSITE_URL || 'https://innovaft.com'
  const logoUrl = `${domain}/images/logo.png`

  return (
    <>
      <HomePage
        projects={projects}
        projectsError={projectsError}
        marketingProjects={marketingProjects}
        marketingProjectsError={marketingProjectsError}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Innovaft',
            url: 'https://innovaft.com',
            logo: logoUrl,
            description:
              'Innovaft is a leading IT company in Hisar offering powerful tech solutions and hands-on training in Full Stack Development, UI/UX Design, Web Development, and more. Join our upcoming launch and start your tech journey!',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Hisar',
              addressRegion: 'Haryana',
              addressCountry: 'India',
            },
            sameAs: [
              'https://x.com/InnovaftCo',
              'https://www.facebook.com/profile.php?id=61572956934556',
              'https://www.linkedin.com/company/innovaft',
            ],
          }),
        }}
      />
    </>
  )
}
