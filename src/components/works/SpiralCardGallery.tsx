"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { getSpiralCardItems, type SpiralCardItem } from "@/data/spiralCards";
import {
  computeCardJitter,
  computeSpiralPose,
  type SpiralPathConfig,
} from "@/lib/spiralPath";

const CARDS = getSpiralCardItems();

const HEIGHT_SPAN = 520;
const R_MAX = 240;
const R_MIN = 36;
const TOTAL_TURNS = 2.4;
const AUTO_ROTATION_MS = 32000;
const MOUSE_LERP = 0.055;
const MAX_ROT_Y = 26;
const MAX_ROT_X = 5.5;
const CARD_W = 150;
const CARD_H = 150;

interface MotionState {
  mouseTargetX: number;
  mouseTargetY: number;
  mouseCurrentX: number;
  mouseCurrentY: number;
  rotX: number;
  rotY: number;
  scrollOffset: number;
  time: number;
}

function lerp(current: number, target: number, factor: number) {
  return current + (target - current) * factor;
}

function CardSlot({
  card,
  setRef,
}: {
  card: SpiralCardItem;
  setRef: (el: HTMLDivElement | null) => void;
}) {
  const inner = (
    <div
      className="relative overflow-hidden border border-charcoal/8 bg-paper-warm/80 p-3"
      style={{ width: CARD_W, height: CARD_H }}
    >
      <Image
        src={card.src}
        alt={card.alt}
        fill
        className="object-contain"
        sizes={`${CARD_W}px`}
        draggable={false}
      />
    </div>
  );

  return (
    <div
      ref={setRef}
      className="absolute left-1/2 top-1/2 will-change-transform"
      style={{
        width: CARD_W,
        height: CARD_H,
        marginLeft: -CARD_W / 2,
        marginTop: -CARD_H / 2,
        transformStyle: "preserve-3d",
      }}
    >
      {card.href ? (
        <Link href={card.href} className="block" draggable={false}>
          {inner}
        </Link>
      ) : (
        inner
      )}
    </div>
  );
}

export function SpiralCardGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const motionRef = useRef<MotionState>({
    mouseTargetX: 0,
    mouseTargetY: 0,
    mouseCurrentX: 0,
    mouseCurrentY: 0,
    rotX: 0,
    rotY: 0,
    scrollOffset: 0,
    time: 0,
  });
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const group = groupRef.current;
    if (!section || !group) return;

    const onPointerMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      motionRef.current.mouseTargetX = Math.max(-1, Math.min(1, nx));
      motionRef.current.mouseTargetY = Math.max(-1, Math.min(1, ny));
    };

    const onPointerLeave = () => {
      motionRef.current.mouseTargetX = 0;
      motionRef.current.mouseTargetY = 0;
    };

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.5;
      const sectionMid = rect.top + rect.height * 0.5;
      const delta = (viewMid - sectionMid) / window.innerHeight;
      motionRef.current.scrollOffset = delta * HEIGHT_SPAN * 0.35;
    };

    section.addEventListener("pointermove", onPointerMove);
    section.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    let frame = 0;

    const tick = (timestamp: number) => {
      if (startTimeRef.current === null) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const state = motionRef.current;

      state.time = elapsed / 1000;

      state.mouseCurrentX = lerp(
        state.mouseCurrentX,
        state.mouseTargetX,
        MOUSE_LERP
      );
      state.mouseCurrentY = lerp(
        state.mouseCurrentY,
        state.mouseTargetY,
        MOUSE_LERP
      );

      const autoRotDeg = (elapsed / AUTO_ROTATION_MS) * 360;
      const targetRotY = state.mouseCurrentX * MAX_ROT_Y + autoRotDeg;
      const targetRotX = -state.mouseCurrentY * MAX_ROT_X;

      state.rotY = lerp(state.rotY, targetRotY, MOUSE_LERP);
      state.rotX = lerp(state.rotX, targetRotX, MOUSE_LERP);

      group.style.transform = `rotateX(${state.rotX}deg) rotateY(${state.rotY}deg)`;

      const pathBase: Omit<SpiralPathConfig, "index"> = {
        count: CARDS.length,
        autoAngle: 0,
        heightSpan: HEIGHT_SPAN,
        rMax: R_MAX,
        rMin: R_MIN,
        totalTurns: TOTAL_TURNS,
      };

      CARDS.forEach((_, index) => {
        const el = cardRefs.current[index];
        if (!el) return;

        const pose = computeSpiralPose({ ...pathBase, index });
        const jitter = computeCardJitter(index, state.time);
        const counterRotY = -state.rotY * pose.depthFactor * 0.32;

        const y =
          pose.y + jitter.y + state.scrollOffset + Math.sin(state.time * 0.15) * 8;

        el.style.transform = [
          `translate3d(${pose.x + jitter.x}px, ${y}px, ${pose.z + jitter.z}px)`,
          `rotateY(${pose.rotateY + counterRotY}deg)`,
          `scale(${pose.scale})`,
        ].join(" ");
      });

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative mx-auto flex min-h-[70vh] max-w-6xl items-center justify-center overflow-hidden"
      aria-label="技能螺旋展示"
    >
      <div
        className="relative h-[min(72vh,640px)] w-full"
        style={{ perspective: 1100, perspectiveOrigin: "50% 45%" }}
      >
        <div
          ref={groupRef}
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          {CARDS.map((card, index) => (
            <CardSlot
              key={card.id}
              card={card}
              setRef={(el) => {
                cardRefs.current[index] = el;
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
