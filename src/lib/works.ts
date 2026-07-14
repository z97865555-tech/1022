import worksData from "@/data/works.json";

export interface WorkImage {
  src: string;
  alt: string;
  caption: string;
}

export interface WorkSubProject {
  id: string;
  title: string;
  cover: string;
  images: WorkImage[];
}

export interface Work {
  slug: string;
  index: string;
  title: string;
  detailTitle?: string;
  period?: string;
  category: string;
  tagline: string;
  thumbnail: string;
  cover: string;
  description: string;
  background: string;
  process: string;
  highlights?: string[];
  images: WorkImage[];
  subProjects?: WorkSubProject[];
  tags: string[];
}

export function getAllWorks(): Work[] {
  return worksData as Work[];
}

export function getWorkBySlug(slug: string): Work | undefined {
  return getAllWorks().find((work) => work.slug === slug);
}

export function getAdjacentWorks(slug: string): {
  prev: Work | null;
  next: Work | null;
} {
  const works = getAllWorks();
  const index = works.findIndex((work) => work.slug === slug);

  if (index === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: index > 0 ? works[index - 1] : null,
    next: index < works.length - 1 ? works[index + 1] : null,
  };
}
