import { FadeInWhenVisible } from "@/components/FadeInWhenVisible";
import { EnvelopeContact } from "@/components/contact/EnvelopeContact";

export function Contact() {
  return (
    <section id="contact" className="px-6 py-32 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <FadeInWhenVisible>
          <h2 className="mb-16 font-serif text-3xl tracking-greeting text-charcoal md:text-4xl">
            Contact
          </h2>
        </FadeInWhenVisible>

        <FadeInWhenVisible delay={0.08}>
          <EnvelopeContact />
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
