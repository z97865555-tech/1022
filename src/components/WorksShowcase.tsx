import Image from "next/image";
import { FadeInWhenVisible } from "@/components/FadeInWhenVisible";
import { getAllProjects, type Project } from "@/lib/projects";

function WorkChapter({ project, index }: { project: Project; index: number }) {
  return (
    <FadeInWhenVisible delay={index * 0.06}>
      <article className="border-t border-charcoal/10 py-14 first:border-t-0 first:pt-0 md:py-20">
        {/* Chapter header */}
        <div className="mb-10 flex items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span className="font-sans text-xs tracking-widest text-charcoal-muted">
              {project.chapter}
            </span>
            <h3 className="font-serif text-2xl tracking-greeting text-charcoal md:text-3xl">
              {project.title}
            </h3>
          </div>
          <span className="hidden shrink-0 font-sans text-xs text-charcoal-muted md:block">
            {project.year}
          </span>
        </div>

        {/* Codex-style two-column thread */}
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-12 lg:gap-16">
          {/* Left — prompt */}
          <div className="flex flex-col gap-4">
            <div className="rounded-sm border border-charcoal/10 bg-paper-warm px-5 py-5 md:px-6 md:py-6">
              <p className="mb-3 font-sans text-[11px] uppercase tracking-widest text-charcoal-muted">
                Brief
              </p>
              <p className="font-sans text-sm leading-relaxed text-charcoal md:text-base md:leading-loose">
                {project.prompt}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 px-1">
              <span className="rounded-sm border border-charcoal/10 px-2.5 py-1 font-sans text-[11px] text-charcoal-muted">
                {project.role}
              </span>
              <span className="rounded-sm border border-charcoal/10 px-2.5 py-1 font-sans text-[11px] text-charcoal-muted md:hidden">
                {project.year}
              </span>
            </div>
          </div>

          {/* Right — response + images */}
          <div className="flex flex-col gap-8">
            <div className="space-y-5 font-sans text-sm leading-loose text-charcoal-light md:text-base">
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

            {/* Image references — Codex file-card style */}
            {project.images.length > 0 && (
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
            )}

            {/* Deliverable links */}
            {project.deliverables.length > 0 && (
              <div className="flex flex-wrap gap-2 border-t border-charcoal/8 pt-6">
                {project.deliverables.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-charcoal/10 px-3 py-1.5 font-sans text-xs text-charcoal-light transition-colors duration-300 hover:border-charcoal/20 hover:text-charcoal"
                  >
                    <span className="text-charcoal-muted">↗</span>
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </article>
    </FadeInWhenVisible>
  );
}

export function WorksShowcase() {
  const projects = getAllProjects();

  return (
    <section id="works" className="px-6 py-32 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <FadeInWhenVisible>
          <header className="mb-16 md:mb-20">
            <h2 className="font-serif text-3xl tracking-greeting text-charcoal md:text-4xl">
              Selected Work
            </h2>
            <p className="mt-4 max-w-lg font-sans text-sm leading-relaxed text-charcoal-muted md:text-base">
              章节式作品记录 — 每个项目以问题出发，展开过程与成果。
            </p>
          </header>
        </FadeInWhenVisible>

        <div className="border-t border-charcoal/10">
          {projects.map((project, index) => (
            <WorkChapter key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
