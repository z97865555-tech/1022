import { FadeInWhenVisible } from "@/components/FadeInWhenVisible";
import { AboutIllustration } from "@/components/illustrations/AboutIllustration";

export function About() {
  return (
    <section id="about" className="px-6 py-32 md:px-12 lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-16 md:flex-row md:items-start md:gap-20 lg:gap-28">
        <FadeInWhenVisible className="order-2 w-full max-w-[260px] shrink-0 md:order-1 md:max-w-[300px] lg:max-w-[340px]">
          <AboutIllustration className="h-auto w-full text-ink" />
        </FadeInWhenVisible>

        <div className="order-1 flex w-full flex-col gap-8 md:order-2 md:max-w-xl md:pt-8 lg:max-w-2xl lg:pt-12">
          <FadeInWhenVisible>
            <h2 className="font-serif text-3xl tracking-greeting text-charcoal md:text-4xl lg:text-5xl">
              a little about me.
            </h2>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.1}>
            <p className="font-sans text-base leading-loose text-charcoal-light sm:text-lg">
              I grew up drawing in the margins of notebooks — and never really
              stopped. After studying design, I found myself drawn to the space
              where <strong className="font-semibold text-charcoal">visual thinking</strong> meets{" "}
              <strong className="font-semibold text-charcoal">written clarity</strong>.
            </p>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.18}>
            <p className="font-sans text-base leading-loose text-charcoal-light sm:text-lg">
              Today, I work at the intersection of{" "}
              <strong className="font-semibold text-charcoal">academic research</strong> and{" "}
              <strong className="font-semibold text-charcoal">content operations</strong>.
              I help teams turn complex ideas into stories people actually want
              to read — with structure, data, and just enough quiet craft.
            </p>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.26}>
            <p className="font-sans text-base leading-loose text-charcoal-light sm:text-lg">
              When I&apos;m not building editorial systems, you&apos;ll find me
              sketching, reading, or rearranging the same three books on my desk
              for the hundredth time.
            </p>
          </FadeInWhenVisible>
        </div>
      </div>
    </section>
  );
}
