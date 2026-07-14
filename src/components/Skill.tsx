import { FadeInWhenVisible } from "@/components/FadeInWhenVisible";
import { SpiralCardGallery } from "@/components/works/SpiralCardGallery";

export function Skill() {
  return (
    <section id="skill" className="px-6 py-32 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <FadeInWhenVisible>
          <h2 className="mb-16 font-serif text-3xl tracking-greeting text-charcoal md:text-4xl">
            Skill
          </h2>
        </FadeInWhenVisible>

        <FadeInWhenVisible delay={0.08}>
          <SpiralCardGallery />
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
