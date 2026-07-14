import projectsData from "@/data/projects.json";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  chapter: string;
  title: string;
  prompt: string;
  description?: string;
  year: string;
  role: string;
  thumbnail: string;
  overview: string;
  context: string;
  process: string;
  outcome: string;
  images: ProjectImage[];
  deliverables: string[];
}

export function getAllProjects(): Project[] {
  return projectsData as Project[];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const projects = getAllProjects();
  const index = projects.findIndex((project) => project.slug === slug);

  if (index === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}
