"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EnvelopeStars } from "@/components/contact/EnvelopeStars";
import "./EnvelopeContact.css";

const easeOut = [0.25, 0.1, 0.25, 1] as const;

const openEase = { duration: 0.42, ease: easeOut };
const closeEase = { duration: 0.3, ease: easeOut };

function usePrefersHover() {
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return canHover;
}

function ContactLetter({ isOpen }: { isOpen: boolean }) {
  return (
    <motion.div
      className="envelope-letter"
      initial={false}
      animate={{
        y: isOpen ? -196 : 36,
        x: 0,
        rotate: isOpen ? -2 : 0,
        scale: isOpen ? 1.02 : 0.95,
        z: isOpen ? 48 : -4,
      }}
      style={{ zIndex: isOpen ? 30 : 2 }}
      transition={{
        ...(isOpen ? openEase : closeEase),
        delay: isOpen ? 0.08 : 0,
      }}
    >
      <div className="envelope-letter-inner">
        <p className="envelope-letter-line">电话：18703956600</p>
        <p className="envelope-letter-line">
          邮箱：
          <a
            href="mailto:1361271224@qq.com"
            className="text-charcoal underline-offset-2 hover:underline"
            onClick={(event) => event.stopPropagation()}
          >
            1361271224@qq.com
          </a>
        </p>
        <p className="envelope-letter-line">所在城市：泉州—最快三天内可到岗</p>
      </div>
    </motion.div>
  );
}

export function EnvelopeContact() {
  const [isOpen, setIsOpen] = useState(false);
  const canHover = usePrefersHover();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (canHover || !isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [canHover, isOpen]);

  const handleEnter = () => {
    if (canHover) setIsOpen(true);
  };

  const handleLeave = () => {
    if (canHover) setIsOpen(false);
  };

  const handleClick = () => {
    if (!canHover) setIsOpen((current) => !current);
  };

  return (
    <div
      ref={rootRef}
      className="envelope-scene"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      aria-label="展开信封查看联系方式"
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setIsOpen((current) => !current);
        }
      }}
    >
      <div className="envelope-tilt">
        <div className="envelope-body">
          <div className="envelope-back paper-texture deckled" aria-hidden />

          <div className="envelope-wing envelope-wing-left paper-texture" aria-hidden>
            <EnvelopeStars className="envelope-pattern" viewBox="0 0 220 200" />
          </div>

          <div className="envelope-wing envelope-wing-right paper-texture" aria-hidden>
            <EnvelopeStars className="envelope-pattern" viewBox="0 0 220 200" />
          </div>

          <div className="envelope-pocket paper-texture deckled" aria-hidden>
            <EnvelopeStars className="envelope-pattern" viewBox="0 0 440 110" />
          </div>

          <motion.div
            className={`envelope-flap${isOpen ? " envelope-flap--open" : ""}`}
            initial={false}
            animate={{ rotateX: isOpen ? -132 : 0 }}
            transition={isOpen ? openEase : closeEase}
            style={{ transformOrigin: "top center" }}
            aria-hidden
          >
            <div className="envelope-flap-face paper-texture">
              <EnvelopeStars className="envelope-pattern envelope-pattern-flap" viewBox="0 0 440 160" />
            </div>
          </motion.div>

          <div
            className={`envelope-letters${isOpen ? " envelope-letters--open" : ""}`}
          >
            <ContactLetter isOpen={isOpen} />
          </div>
        </div>
      </div>

      <p className="mt-10 text-center font-sans text-xs text-charcoal-muted">
        {canHover ? "悬停拆开信封" : "点击拆开信封"}
      </p>
    </div>
  );
}
