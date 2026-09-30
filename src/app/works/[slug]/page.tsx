import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkDetailContent } from "@/components/works/WorkDetailContent";
import {
  getAdjacentWorks,
  getAllWorks,
  getWorkBySlug,
} from "@/lib/works";

interface WorkPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllWorks().map((work) => ({ slug: work.slug }));
}

export function generateMetadata({ params }: WorkPageProps): Metadata {
  const work = getWorkBySlug(params.slug);

  if (!work) {
    return { title: "作品未找到" };
  }

  const pageTitle = work.detailTitle ?? work.title;
  const pageDescription = work.description || work.tagline;

  return {
    title: `${pageTitle} — Elaine Zhang`,
    description: pageDescription,
    openGraph: {
      title: `${pageTitle} — Elaine Zhang`,
      description: pageDescription,
      type: "article",
    },
  };
}

export default function WorkDetailPage({ params }: WorkPageProps) {
  const work = getWorkBySlug(params.slug);

  if (!work) {
    notFound();
  }

  const { prev, next } = getAdjacentWorks(params.slug);

  return (
    <main className="min-h-screen bg-paper px-6 pb-24 pt-28 md:px-12 lg:px-20">
      <WorkDetailContent work={work} prev={prev} next={next} />
    </main>
  );
}
