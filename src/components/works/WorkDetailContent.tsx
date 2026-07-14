"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedLink } from "@/components/AnimatedLink";
import { WorkDetailNav } from "@/components/works/WorkDetailNav";
import { type Work } from "@/lib/works";

const easeOut = [0.25, 0.1, 0.25, 1] as const;

interface WorkDetailContentProps {
  work: Work;
  prev: Work | null;
  next: Work | null;
}

function HighlightItem({ text }: { text: string }) {
  const colonIndex = text.indexOf("：");
  const label = colonIndex > -1 ? text.slice(0, colonIndex) : "";
  const body = colonIndex > -1 ? text.slice(colonIndex + 1) : text;

  return (
    <p className="leading-loose">
      {label && (
        <strong className="font-semibold text-charcoal">{label}：</strong>
      )}
      {body}
    </p>
  );
}

function ImageGrid({ images }: { images: Work["images"] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image) => (
        <figure
          key={image.src}
          className="overflow-hidden border border-charcoal/10 bg-paper-warm/30"
        >
          <div className="relative mx-auto aspect-[4/3] w-full">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-contain object-center"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <figcaption className="border-t border-charcoal/8 px-4 py-3 font-sans text-xs text-charcoal-muted">
            {image.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function WorkDetailContent({ work, prev, next }: WorkDetailContentProps) {
  const displayTitle = work.detailTitle ?? work.title;
  const hasHighlights = work.highlights && work.highlights.length > 0;
  const hasLegacySections =
    work.description || work.background || work.process;
  const hasSubProjects = work.subProjects && work.subProjects.length > 0;
  const isLandscapeCover = work.slug === "design-portfolio";

  return (
    <article className="mx-auto max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easeOut }}
      >
        <AnimatedLink
          href="/#works"
          className="mb-12 inline-block font-sans text-sm text-charcoal-muted"
        >
          ← 返回列表
        </AnimatedLink>
      </motion.div>

      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: easeOut, delay: 0.05 }}
        className="mb-14"
      >
        <div className="mb-4 flex flex-wrap items-center gap-4">
          <span className="font-sans text-xs tracking-widest text-charcoal-muted">
            {work.index}
          </span>
          <span className="font-sans text-xs text-charcoal-muted">
            {work.category}
          </span>
          {work.period && (
            <span className="font-sans text-xs text-charcoal-muted">
              {work.period}
            </span>
          )}
        </div>
        <motion.h1
          layoutId={`work-title-${work.slug}`}
          className="font-serif text-3xl leading-tight tracking-greeting text-charcoal md:text-4xl lg:text-5xl"
        >
          {displayTitle}
        </motion.h1>
        {work.tagline && (
          <p className="mt-4 font-serif text-lg italic text-charcoal-light md:text-xl">
            {work.tagline}
          </p>
        )}
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: easeOut, delay: 0.12 }}
        className="relative mb-14 overflow-hidden border border-charcoal/10 bg-paper-warm/40"
      >
        <div
          className={
            isLandscapeCover
              ? "relative mx-auto aspect-[16/9] w-full max-w-3xl"
              : "relative mx-auto aspect-[9/16] max-h-[520px] w-full max-w-sm"
          }
        >
          <Image
            src={work.cover}
            alt={displayTitle}
            fill
            className="object-contain object-center"
            sizes={
              isLandscapeCover
                ? "(max-width: 768px) 100vw, 768px"
                : "(max-width: 768px) 100vw, 384px"
            }
            priority
          />
        </div>
      </motion.div>

      {hasHighlights && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut, delay: 0.18 }}
          className="mb-14 space-y-6 font-sans text-base text-charcoal-light md:text-lg"
        >
          {work.highlights!.map((item) => (
            <HighlightItem key={item.slice(0, 12)} text={item} />
          ))}
        </motion.div>
      )}

      {hasLegacySections && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut, delay: 0.18 }}
          className="mb-14 space-y-8 font-sans text-base leading-loose text-charcoal-light md:text-lg"
        >
          {work.description && (
            <section>
              <h2 className="mb-3 font-serif text-xl text-charcoal md:text-2xl">
                项目说明
              </h2>
              <p>{work.description}</p>
            </section>
          )}
          {work.background && (
            <section>
              <h2 className="mb-3 font-serif text-xl text-charcoal md:text-2xl">
                创作背景
              </h2>
              <p>{work.background}</p>
            </section>
          )}
          {work.process && (
            <section>
              <h2 className="mb-3 font-serif text-xl text-charcoal md:text-2xl">
                过程记录
              </h2>
              <p>{work.process}</p>
            </section>
          )}
        </motion.div>
      )}

      {hasSubProjects && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut, delay: 0.24 }}
          className="mb-14 space-y-16"
        >
          {work.subProjects!.map((project, index) => (
            <section key={project.id}>
              <div className="mb-6 flex items-baseline gap-4">
                <span className="font-sans text-xs tracking-widest text-charcoal-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="font-serif text-2xl text-charcoal md:text-3xl">
                  {project.title}
                </h2>
              </div>
              <div className="relative mb-8 overflow-hidden border border-charcoal/10 bg-paper-warm/30">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    className="object-contain object-center"
                    sizes="(max-width: 768px) 100vw, 896px"
                  />
                </div>
              </div>
              {project.images.length > 1 && (
                <ImageGrid images={project.images.slice(1)} />
              )}
            </section>
          ))}
        </motion.div>
      )}

      {!hasSubProjects && work.images.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut, delay: 0.24 }}
          className="mb-10"
        >
          <ImageGrid images={work.images} />
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mb-16 flex flex-wrap gap-2"
      >
        {work.tags.map((tag) => (
          <span
            key={tag}
            className="border border-charcoal/10 px-3 py-1 font-sans text-xs text-charcoal-muted"
          >
            {tag}
          </span>
        ))}
      </motion.div>

      <WorkDetailNav prev={prev} next={next} />
    </article>
  );
}
