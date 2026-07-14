import { AnimatedLink } from "@/components/AnimatedLink";

const links = [
  { label: "首页", href: "/" },
  { label: "About me", href: "/#about-me" },
  { label: "Skill", href: "/#skill" },
  { label: "Contact", href: "/#contact" },
];

export function WorksNav() {
  return (
    <header className="fixed top-0 z-50 w-full px-6 py-6 md:px-12 lg:px-20">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        <AnimatedLink
          href="/"
          className="font-serif text-sm tracking-wide text-charcoal"
        >
          Elanie
        </AnimatedLink>

        <ul className="flex items-center gap-6 md:gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <AnimatedLink
                href={link.href}
                className="font-sans text-sm text-charcoal-light transition-colors duration-300 hover:text-charcoal"
              >
                {link.label}
              </AnimatedLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
