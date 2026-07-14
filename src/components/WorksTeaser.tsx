import { AnimatedLink } from "@/components/AnimatedLink";
import { FadeInWhenVisible } from "@/components/FadeInWhenVisible";

export function WorksTeaser() {
  return (
    <section className="px-6 py-32 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <FadeInWhenVisible>
          <p className="mb-3 font-serif text-sm italic text-charcoal-muted">
            selected pieces
          </p>
          <h2 className="font-serif text-3xl tracking-greeting text-charcoal md:text-4xl">
            作品 / Works
          </h2>
          <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-charcoal-light md:text-base">
            五个方向的作品集 — 悬停预览，点击进入详情。
          </p>
          <AnimatedLink
            href="/works"
            className="mt-8 inline-block font-sans text-base text-charcoal-light transition-colors duration-300 hover:text-charcoal md:text-lg"
          >
            浏览全部作品 →
          </AnimatedLink>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
