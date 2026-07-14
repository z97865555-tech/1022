"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { AnimatedLink } from "@/components/AnimatedLink";
import { useIsDesktop, useMouseLerp } from "@/hooks/useMouseLerp";
import { getAllWorks, type Work } from "@/lib/works";

const easeOut = [0.25, 0.1, 0.25, 1] as const;

function WorkListItem({
  work,
  isActive,
  hasActive,
  isExpanded,
  onHover,
  onLeave,
  onToggle,
}: {
  work: Work;
  isActive: boolean;
  hasActive: boolean;
  isExpanded: boolean;
  onHover: () => void;
  onLeave: () => void;
  onToggle: () => void;
}) {
  const dimmed = hasActive && !isActive && !isExpanded;

  return (
    <li className="border-t border-charcoal/8 first:border-t-0">
      <div
        className="group relative py-7 md:py-10"
        onMouseEnter={onHover}
        onMouseLeave={onLeave}
      >
        <motion.div
          animate={{ opacity: dimmed ? 0.5 : 1 }}
          transition={{ duration: 0.35, ease: easeOut }}
        >
          <button
            type="button"
            className="flex w-full items-baseline gap-4 text-left md:hidden"
            onClick={onToggle}
            aria-expanded={isExpanded}
          >
            <span className="font-sans text-xs tracking-widest text-charcoal-muted">
              {work.index}
            </span>
            <motion.span
              animate={{
                scale: isExpanded ? 1.03 : 1,
                fontWeight: isExpanded ? 600 : 400,
              }}
              transition={{ duration: 0.32, ease: easeOut }}
              className="font-serif text-2xl text-charcoal"
            >
              {work.title}
            </motion.span>
          </button>

          <Link
            href={`/works/${work.slug}`}
            className="hidden items-baseline gap-6 md:flex"
            scroll
          >
            <span className="w-8 shrink-0 font-sans text-xs tracking-widest text-charcoal-muted">
              {work.index}
            </span>
            <motion.span
              layoutId={`work-title-${work.slug}`}
              animate={{
                scale: isActive ? 1.04 : 1,
                fontWeight: isActive ? 600 : 400,
                color: isActive ? "#2C2C2C" : "#6B6B6B",
              }}
              transition={{ duration: 0.35, ease: easeOut }}
              className="origin-left font-serif text-3xl tracking-greeting lg:text-4xl xl:text-5xl"
            >
              {work.title}
            </motion.span>
            <motion.span
              animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -8 }}
              transition={{ duration: 0.3, ease: easeOut }}
              className="ml-auto hidden font-sans text-sm text-charcoal-muted lg:block"
            >
              {work.category}
            </motion.span>
          </Link>
        </motion.div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: easeOut }}
              className="overflow-hidden md:hidden"
            >
              <div className="pb-2 pt-4">
                <div className="relative mb-4 aspect-[4/3] overflow-hidden border border-charcoal/10 bg-paper-warm/50">
                  <Image
                    src={work.thumbnail}
                    alt={work.title}
                    fill
                    className={
                      work.slug === "design-portfolio"
                        ? "object-contain object-center"
                        : "object-cover"
                    }
                    sizes="100vw"
                  />
                </div>
                <p className="mb-4 font-sans text-sm leading-relaxed text-charcoal-light">
                  {work.tagline}
                </p>
                <AnimatedLink
                  href={`/works/${work.slug}`}
                  className="font-sans text-sm text-charcoal"
                >
                  查看详情 →
                </AnimatedLink>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}

function FloatingPreview({
  work,
  position,
}: {
  work: Work;
  position: { x: number; y: number };
}) {
  const previewWidth = 280;
  const previewHeight = 210;
  const offsetX = 32;
  const offsetY = -previewHeight / 2;

  const maxLeft =
    typeof window !== "undefined" ? window.innerWidth - previewWidth - 24 : 9999;
  const left = Math.min(position.x + offsetX, maxLeft);
  const top = Math.max(24, position.y + offsetY);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: easeOut }}
      className="pointer-events-none fixed z-40 hidden md:block"
      style={{ left, top, width: previewWidth }}
    >
      <div className="overflow-hidden border border-charcoal/10 bg-paper/90 backdrop-blur-[2px]">
        <div
          className={
            work.slug === "design-portfolio"
              ? "relative aspect-[16/9] w-full bg-paper-warm/40"
              : "relative aspect-[9/16] max-h-[280px] w-full bg-paper-warm/40"
          }
        >
          <Image
            src={work.thumbnail}
            alt={work.title}
            fill
            className="object-contain object-center"
            sizes="280px"
            priority
          />
        </div>
        <div className="px-4 py-3">
          <p className="font-serif text-sm text-charcoal">{work.title}</p>
          <p className="mt-1 font-sans text-xs leading-relaxed text-charcoal-muted">
            {work.tagline}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function FixedPreview({ work }: { work: Work }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.4, ease: easeOut }}
      className="sticky top-32 hidden lg:block"
    >
      <div className="overflow-hidden border border-charcoal/10 bg-paper-warm/30">
        <div
          className={
            work.slug === "design-portfolio"
              ? "relative aspect-[16/9] w-full"
              : "relative aspect-[9/16] max-h-[360px] w-full"
          }
        >
          <Image
            src={work.cover}
            alt={work.title}
            fill
            className="object-contain object-center"
            sizes="360px"
          />
        </div>
        <div className="space-y-2 px-5 py-5">
          <p className="font-sans text-[11px] uppercase tracking-widest text-charcoal-muted">
            {work.category}
          </p>
          <p className="font-serif text-lg italic text-charcoal">{work.tagline}</p>
        </div>
      </div>
      <svg
        viewBox="0 0 120 24"
        className="mt-6 h-6 w-24 text-charcoal/25"
        aria-hidden
      >
        <path
          d="M4 18 C30 8, 60 20, 116 10"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

export function WorksList() {
  const works = getAllWorks();
  const isDesktop = useIsDesktop();
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const mouse = useMouseLerp(Boolean(hoveredSlug && isDesktop));

  const activeWork = works.find((w) => w.slug === hoveredSlug) ?? null;

  return (
    <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20 xl:grid-cols-[minmax(0,1fr)_360px]">
      <div>
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="mb-16 md:mb-24"
        >
          <p className="mb-3 font-serif text-sm italic text-charcoal-muted">
            a handmade collection
          </p>
          <h2 className="font-serif text-4xl tracking-greeting text-charcoal md:text-5xl lg:text-6xl">
            作品 / Works
          </h2>
          <p className="mt-5 max-w-md font-sans text-sm leading-relaxed text-charcoal-light md:text-base">
            翻页般浏览五个方向的作品 — 悬停预览，点击进入详情。
          </p>
        </motion.header>

        <ul>
          {works.map((work) => (
            <WorkListItem
              key={work.slug}
              work={work}
              isActive={hoveredSlug === work.slug}
              hasActive={hoveredSlug !== null}
              isExpanded={expandedSlug === work.slug}
              onHover={() => isDesktop && setHoveredSlug(work.slug)}
              onLeave={() => isDesktop && setHoveredSlug(null)}
              onToggle={() =>
                setExpandedSlug((current) =>
                  current === work.slug ? null : work.slug
                )
              }
            />
          ))}
        </ul>
        <div className="border-t border-charcoal/8" />
      </div>

      <aside className="hidden lg:block">
        <AnimatePresence mode="wait">
          {activeWork ? (
            <FixedPreview key={activeWork.slug} work={activeWork} />
          ) : (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              className="sticky top-32 font-sans text-sm leading-relaxed text-charcoal-muted"
            >
              将鼠标悬停在左侧作品名称上，预览将在此显示。
            </motion.div>
          )}
        </AnimatePresence>
      </aside>

      <AnimatePresence>
        {activeWork && isDesktop && (
          <FloatingPreview work={activeWork} position={mouse} />
        )}
      </AnimatePresence>
    </div>
  );
}
