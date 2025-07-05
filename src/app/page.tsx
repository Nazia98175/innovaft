import { Project } from '@/components/common/types'
import HomePage from '@/components/marketing/HomePage'

// Server-side data fetching function
async function fetchProjects(): Promise<{
  projects: Project[]
  error: string | null
}> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/projects?filters[isFeatured][$eq]=true&sort=sortOrder&populate=image`,
      {
        // Add cache control for better performance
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

// Server Component (default export)
export default async function Page() {
  const { projects, error } = await fetchProjects()

  return <HomePage projects={projects} projectsError={error} />
}
