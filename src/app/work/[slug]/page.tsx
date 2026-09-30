import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AnimatedLink } from "@/components/AnimatedLink";
import { FadeInWhenVisible } from "@/components/FadeInWhenVisible";
import { ProjectNav } from "@/components/ProjectNav";
import {
  getAdjacentProjects,
  getAllProjects,
  getProjectBySlug,
} from "@/lib/projects";

interface ProjectPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — Elaine Zhang`,
    description: project.overview,
    openGraph: {
      title: `${project.title} — Elaine Zhang`,
      description: project.overview,
      type: "article",
    },
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(params.slug);

  return (
    <main className="min-h-screen px-6 pb-24 pt-28 md:px-12 lg:px-20">
      <article className="mx-auto max-w-5xl">
        <FadeInWhenVisible>
          <AnimatedLink
            href="/#works"
            className="mb-12 inline-block font-sans text-sm text-charcoal-muted"
          >
            ← 返回作品
          </AnimatedLink>
        </FadeInWhenVisible>

        <FadeInWhenVisible delay={0.05}>
          <header className="mb-12 flex items-baseline gap-4">
            <span className="font-sans text-xs tracking-widest text-charcoal-muted">
              {project.chapter}
            </span>
            <h1 className="font-serif text-4xl tracking-greeting text-charcoal md:text-5xl">
              {project.title}
            </h1>
          </header>
        </FadeInWhenVisible>

        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-14">
          <FadeInWhenVisible delay={0.08}>
            <div className="rounded-sm border border-charcoal/10 bg-paper-warm px-5 py-5 md:px-6 md:py-6">
              <p className="mb-3 font-sans text-[11px] uppercase tracking-widest text-charcoal-muted">
                Brief
              </p>
              <p className="font-sans text-sm leading-relaxed text-charcoal md:text-base md:leading-loose">
                {project.prompt}
              </p>
            </div>
          </FadeInWhenVisible>

          <div className="flex flex-col gap-10">
            <FadeInWhenVisible delay={0.12}>
              <div className="space-y-5 font-sans text-base leading-loose text-charcoal-light">
                <p>
                  <strong className="font-semibold text-charcoal">背景 · </strong>
                  {project.context}
                </p>
                <p>
                  <strong className="font-semibold text-charcoal">过程 · </strong>
                  {project.process}
                </p>
                <p>
                  <strong className="font-semibold text-charcoal">成果 · </strong>
                  {project.outcome}
                </p>
              </div>
            </FadeInWhenVisible>

            {project.images.length > 0 && (
              <FadeInWhenVisible delay={0.18}>
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.images.map((image) => (
                    <figure
                      key={image.caption}
                      className="overflow-hidden rounded-sm border border-charcoal/10 bg-white/40"
                    >
                      <figcaption className="border-b border-charcoal/8 px-3 py-2 font-sans text-[11px] text-charcoal-muted">
                        {image.caption}
                      </figcaption>
                      <div className="relative aspect-[4/3] bg-paper">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, 40vw"
                        />
                      </div>
                    </figure>
                  ))}
                </div>
              </FadeInWhenVisible>
            )}
          </div>
        </div>

        <FadeInWhenVisible delay={0.24}>
          <ProjectNav prev={prev} next={next} />
        </FadeInWhenVisible>
      </article>
    </main>
  );
}
