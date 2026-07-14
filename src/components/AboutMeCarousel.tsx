"use client";

import { useCallback, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  type PanInfo,
} from "framer-motion";
import educationData from "@/data/education.json";

interface EducationEntry {
  id: string;
  school: string;
  degree: string;
  major: string;
  period: string;
  highlight: string;
}

const ENTRIES = educationData as EducationEntry[];
const COUNT = ENTRIES.length;
const STRIDE = 300;
const SWIPE_THRESHOLD = 72;
const VELOCITY_THRESHOLD = 380;
const CLICK_MAX_MOVE = 10;

const springTransition = {
  type: "spring" as const,
  stiffness: 280,
  damping: 28,
  mass: 0.9,
};

function getRelativeOffset(index: number, active: number, count: number) {
  let diff = index - active;
  if (diff > count / 2) diff -= count;
  if (diff < -count / 2) diff += count;
  return diff;
}

function getCardMotion(offset: number) {
  const abs = Math.abs(offset);
  return {
    x: offset * STRIDE,
    scale: Math.max(0.72, 1 - abs * 0.14),
    opacity: Math.max(0.32, 1 - abs * 0.38),
    rotateY: offset * -42,
    z: -abs * 120,
    zIndex: Math.round(20 - abs * 8),
  };
}

function EducationCardFace({ entry }: { entry: EducationEntry }) {
  return (
    <div className="flex h-full flex-col justify-between p-7 md:p-8">
      <div>
        <p className="mb-5 font-sans text-[11px] uppercase tracking-widest text-charcoal-muted">
          {entry.degree}
        </p>
        <h3 className="font-serif text-2xl leading-snug tracking-greeting text-charcoal md:text-[1.65rem]">
          {entry.school}
        </h3>
        <p className="mt-3 font-sans text-sm text-charcoal-light">{entry.major}</p>
      </div>
      <div>
        <p className="font-sans text-xs text-charcoal-muted">{entry.period}</p>
        <p className="mt-4 line-clamp-3 font-sans text-sm leading-relaxed text-charcoal-light">
          ·{entry.highlight}
        </p>
      </div>
    </div>
  );
}

function CarouselCard({
  entry,
  index,
  activeIndex,
  dragOffset,
  isDragging,
  expanded,
  onSelect,
  onExpand,
}: {
  entry: EducationEntry;
  index: number;
  activeIndex: number;
  dragOffset: number;
  isDragging: boolean;
  expanded: boolean;
  onSelect: (index: number) => void;
  onExpand: (index: number) => void;
}) {
  const offset = getRelativeOffset(index, activeIndex, COUNT);
  const visualOffset = offset + dragOffset / STRIDE;
  const cardMotion = getCardMotion(visualOffset);
  const isCenter = offset === 0 && Math.abs(dragOffset) < 20;

  const pointerOrigin = useRef({ x: 0, y: 0 });
  const wasDragged = useRef(false);

  const handlePointerDown = (event: React.PointerEvent) => {
    pointerOrigin.current = { x: event.clientX, y: event.clientY };
    wasDragged.current = false;
  };

  const handlePointerMove = (event: React.PointerEvent) => {
    const dx = Math.abs(event.clientX - pointerOrigin.current.x);
    const dy = Math.abs(event.clientY - pointerOrigin.current.y);
    if (dx > CLICK_MAX_MOVE || dy > CLICK_MAX_MOVE) {
      wasDragged.current = true;
    }
  };

  const handleClick = () => {
    if (wasDragged.current || expanded) return;
    if (isCenter) {
      onExpand(index);
    } else {
      onSelect(index);
    }
  };

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 w-[280px] md:w-[320px]"
      style={{
        marginLeft: "calc(-1 * min(140px, 40vw))",
        marginTop: -190,
        transformStyle: "preserve-3d",
        zIndex: cardMotion.zIndex,
        pointerEvents: expanded ? "none" : "auto",
      }}
      animate={{
        x: cardMotion.x,
        scale: cardMotion.scale,
        opacity: cardMotion.opacity,
        rotateY: cardMotion.rotateY,
        z: cardMotion.z,
      }}
      transition={isDragging ? { duration: 0 } : springTransition}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onClick={handleClick}
    >
      <div
        className={`h-[380px] overflow-hidden border bg-paper-warm/90 transition-colors duration-300 ${
          isCenter
            ? "border-charcoal/20"
            : "border-charcoal/10 hover:border-charcoal/15"
        }`}
      >
        <EducationCardFace entry={entry} />
      </div>
    </motion.div>
  );
}

function ExpandedPanel({
  entry,
  onClose,
}: {
  entry: EducationEntry;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
      className="absolute inset-0 z-50 flex items-center justify-center px-4"
    >
      <motion.button
        type="button"
        aria-label="关闭详情"
        className="absolute inset-0 bg-paper/80 backdrop-blur-[2px]"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      <motion.article
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 16 }}
        transition={springTransition}
        className="relative z-10 w-full max-w-lg border border-charcoal/15 bg-paper-warm p-8 md:p-10"
      >
        <button
          type="button"
          onClick={onClose}
          className="mb-8 font-sans text-sm text-charcoal-muted transition-colors hover:text-charcoal"
        >
          ← 返回
        </button>

        <p className="mb-3 font-sans text-[11px] uppercase tracking-widest text-charcoal-muted">
          {entry.degree} · {entry.major}
        </p>
        <h3 className="font-serif text-3xl tracking-greeting text-charcoal md:text-4xl">
          {entry.school}
        </h3>
        <p className="mt-3 font-sans text-sm text-charcoal-muted">{entry.period}</p>

        <div className="my-8 h-px bg-charcoal/10" />

        <p className="font-sans text-base leading-loose text-charcoal-light md:text-lg">
          ·{entry.highlight}
        </p>
      </motion.article>
    </motion.div>
  );
}

export function AboutMeCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const goNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % COUNT);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((current) => (current - 1 + COUNT) % COUNT);
  }, []);

  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleDrag = (_: unknown, info: PanInfo) => {
    setDragOffset(info.offset.x);
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    setIsDragging(false);
    const combined = info.offset.x + info.velocity.x * 0.18;

    if (combined < -SWIPE_THRESHOLD || info.velocity.x < -VELOCITY_THRESHOLD) {
      goNext();
    } else if (combined > SWIPE_THRESHOLD || info.velocity.x > VELOCITY_THRESHOLD) {
      goPrev();
    }

    setDragOffset(0);
  };

  const expanded = expandedIndex !== null;
  const expandedEntry =
    expandedIndex !== null ? ENTRIES[expandedIndex] : null;

  return (
    <div className="relative">
      <div
        className="relative mx-auto h-[440px] max-w-4xl select-none touch-pan-y md:h-[460px]"
        style={{ perspective: 1400 }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
          drag={expanded ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          dragMomentum={false}
          onDragStart={handleDragStart}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
        >
          {ENTRIES.map((entry, index) => (
            <CarouselCard
              key={entry.id}
              entry={entry}
              index={index}
              activeIndex={activeIndex}
              dragOffset={dragOffset}
              isDragging={isDragging}
              expanded={expanded}
              onSelect={setActiveIndex}
              onExpand={setExpandedIndex}
            />
          ))}
        </motion.div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 0.12, scale: 0.88 }}
              exit={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
              className="pointer-events-none absolute inset-0"
              style={{ transformStyle: "preserve-3d", perspective: 1400 }}
            >
              {ENTRIES.map((entry, index) => {
                const offset = getRelativeOffset(index, activeIndex, COUNT);
                const cardMotion = getCardMotion(offset);
                return (
                  <motion.div
                    key={entry.id}
                    className="absolute left-1/2 top-1/2 w-[280px] md:w-[320px]"
                    style={{
                      marginLeft: "calc(-1 * min(140px, 40vw))",
                      marginTop: -190,
                      transformStyle: "preserve-3d",
                      zIndex: cardMotion.zIndex,
                    }}
                    animate={{
                      x: cardMotion.x,
                      scale: cardMotion.scale,
                      opacity: cardMotion.opacity,
                      rotateY: cardMotion.rotateY,
                      z: cardMotion.z,
                    }}
                    transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                  >
                    <div className="h-[380px] border border-charcoal/10 bg-paper-warm/90">
                      <EducationCardFace entry={entry} />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {expandedEntry && (
            <ExpandedPanel
              key={expandedEntry.id}
              entry={expandedEntry}
              onClose={() => setExpandedIndex(null)}
            />
          )}
        </AnimatePresence>
      </div>

      {!expanded && (
        <div className="mt-6 flex items-center justify-center gap-6">
          <button
            type="button"
            aria-label="上一张"
            onClick={goPrev}
            className="flex h-10 w-10 items-center justify-center border border-charcoal/15 font-sans text-lg text-charcoal-muted transition-colors hover:border-charcoal/30 hover:text-charcoal"
          >
            ←
          </button>

          <p className="hidden font-sans text-xs text-charcoal-muted sm:block">
            拖拽或点击切换 · 点击中心卡片查看详情
          </p>

          <div className="flex gap-2 sm:hidden">
            {ENTRIES.map((entry, index) => (
              <button
                key={entry.id}
                type="button"
                aria-label={`切换到 ${entry.school}`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-6 bg-charcoal"
                    : "w-1.5 bg-charcoal/25"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="下一张"
            onClick={goNext}
            className="flex h-10 w-10 items-center justify-center border border-charcoal/15 font-sans text-lg text-charcoal-muted transition-colors hover:border-charcoal/30 hover:text-charcoal"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
