import skillsData from "@/data/skills.json";

export interface SpiralCardItem {
  id: string;
  src: string;
  alt: string;
  href?: string;
}

export function getSpiralCardItems(): SpiralCardItem[] {
  return skillsData as SpiralCardItem[];
}
