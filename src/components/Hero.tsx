"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ScrollIndicator } from "@/components/ScrollIndicator";
import TextType from "@/components/TextType";

const easeOut = [0.25, 0.1, 0.25, 1] as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.22,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: easeOut,
    },
  },
};

const titleClassName =
  "font-serif text-4xl leading-[1.15] tracking-greeting text-charcoal sm:text-5xl lg:text-6xl xl:text-7xl";

const subtitleClassName =
  "min-h-[6.5rem] max-w-md font-sans text-base leading-relaxed text-charcoal-light sm:min-h-[5.5rem] sm:text-lg sm:leading-loose";

const introText =
  "Professional with a design background, skilled in translating academic research into data-driven and creative content operations.";

const FRAME_ASPECT = 654 / 981;
const PHOTO_INSET = {
  top: "8.45%",
  right: "12.59%",
  bottom: "25.68%",
  left: "13.24%",
} as const;

export function Hero() {
  return (
    <section className="relative min-h-screen px-6 pb-24 pt-28 md:px-12 lg:px-20">
      <motion.div
        className="mx-auto flex max-w-6xl flex-col items-center gap-12 md:flex-row md:items-center md:gap-16 lg:gap-24"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          variants={itemVariants}
          className="w-full max-w-[260px] shrink-0 md:max-w-[300px] lg:max-w-[340px]"
        >
          <div
            className="relative w-full"
            style={{ aspectRatio: FRAME_ASPECT }}
          >
            <div
              className="absolute overflow-hidden"
              style={{
                top: PHOTO_INSET.top,
                right: PHOTO_INSET.right,
                bottom: PHOTO_INSET.bottom,
                left: PHOTO_INSET.left,
              }}
            >
              <Image
                src="/images/hero/elanie-portrait.png"
                alt="Elanie Zhang"
                fill
                sizes="(max-width: 768px) 200px, (max-width: 1024px) 230px, 260px"
                className="object-cover object-center"
                priority
              />
            </div>
            <Image
              src="/images/hero/portrait-frame.png"
              alt=""
              fill
              sizes="(max-width: 768px) 260px, (max-width: 1024px) 300px, 340px"
              className="pointer-events-none z-10 object-fill"
              aria-hidden
              priority
            />
          </div>
        </motion.div>

        <div className="flex w-full flex-col gap-8 md:max-w-xl md:pt-8 lg:max-w-2xl lg:pt-12">
          <motion.div variants={itemVariants}>
            <h1 className={titleClassName}>
              <TextType
                as="span"
                text="hello, I'm"
                loop={false}
                showCursor={false}
                typingSpeed={95}
                variableSpeed={{ min: 75, max: 115 }}
                initialDelay={500}
                className="block"
              />
              <TextType
                as="span"
                text="Elanie."
                loop={false}
                showCursor
                cursorCharacter="|"
                cursorClassName="font-sans not-italic text-charcoal-muted"
                typingSpeed={90}
                variableSpeed={{ min: 70, max: 110 }}
                initialDelay={1500}
                className="block italic"
              />
            </h1>
          </motion.div>

          <motion.div variants={itemVariants}>
            <TextType
              as="p"
              text={introText}
              loop={false}
              typingSpeed={60}
              variableSpeed={{ min: 50, max: 80 }}
              initialDelay={3200}
              showCursor
              hideCursorWhileTyping
              cursorCharacter="|"
              cursorClassName="font-sans text-charcoal-muted"
              className={subtitleClassName}
            />
          </motion.div>
        </div>
      </motion.div>

      <ScrollIndicator />
    </section>
  );
}
